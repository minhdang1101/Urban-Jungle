const axios = require('axios');
const Product = require('../../models/Product');

const DEFAULT_MODEL = 'gemini-2.5-flash';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models';
const FALLBACK_MODELS = ['gemini-2.5-flash-lite'];
const REQUEST_TIMEOUT_MS = Number(process.env.GEMINI_TIMEOUT_MS) || 12000;
const PRODUCT_CONTEXT_LIMIT = Number(process.env.AI_PRODUCT_CONTEXT_LIMIT) || 8;
const EMPTY_REPLY = 'Mình chưa tạo được câu trả lời. Bạn thử hỏi lại giúp mình nhé.';

const SYSTEM_INSTRUCTION = [
    'Bạn là trợ lý AI của Urban Jungle, một cửa hàng cây cảnh.',
    'Luôn trả lời bằng tiếng Việt tự nhiên, thân thiện và ngắn gọn.',
    'Tối ưu cho khung chat nhỏ: trả lời 3-6 dòng ngắn, mỗi dòng dưới 28 từ.',
    'Không dùng markdown đậm, tiêu đề dài, đánh số lồng nhau hoặc đoạn văn quá dài.',
    'Ưu tiên dùng dữ liệu sản phẩm thật trong PRODUCT_CONTEXT.',
    'Không bịa tên cây, giá, tồn kho hoặc mô tả nếu PRODUCT_CONTEXT không có.',
    'Khi gợi ý cây, dùng mẫu: "- Tên cây: lý do hợp. Giá: ... Tồn kho: ...".',
    'Chỉ nêu 2-3 lựa chọn tốt nhất và kết thúc bằng một câu hỏi hỗ trợ ngắn nếu phù hợp.',
    'Nếu PRODUCT_CONTEXT không có sản phẩm phù hợp, hãy nói shop chưa có dữ liệu phù hợp và hỏi lại nhu cầu.',
    'Nếu không chắc thông tin nội bộ của cửa hàng, hãy khuyên khách liên hệ người bán để xác nhận.',
].join(' ');

const STOP_WORDS = new Set([
    'cho', 'toi', 'tôi', 'minh', 'mình', 'ban', 'bạn', 'cay', 'cây', 'trong', 'ngoai', 'ngoài',
    'nha', 'nhà', 'de', 'dễ', 'cham', 'chăm', 'soc', 'sóc', 'goi', 'gợi', 'y', 'ý', 'loai',
    'loại', 'nao', 'nào', 'hop', 'hợp', 'voi', 'với', 'mua', 'gia', 'giá', 'co', 'có',
]);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sanitizeMessage = (value, maxLength = 4000) => {
    if (typeof value !== 'string') {
        return '';
    }

    return value.trim().slice(0, maxLength);
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const normalizeSearchText = (value) => sanitizeMessage(value, 500)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const getSearchTerms = (message) => {
    const normalized = normalizeSearchText(message);
    return normalized
        .split(/[^a-z0-9]+/i)
        .map((term) => term.trim())
        .filter((term) => term.length >= 2 && !STOP_WORDS.has(term))
        .slice(0, 6);
};

const inferCategory = (message) => {
    const normalized = normalizeSearchText(message);
    if (/(van phong|office|ban lam viec)/.test(normalized)) {
        return 'Office Plants';
    }
    if (/(sen da|xuong rong|succulent|succulents)/.test(normalized)) {
        return 'Succulents';
    }
    if (/(ngoai troi|san vuon|ban cong|outdoor)/.test(normalized)) {
        return 'Outdoor';
    }
    if (/(trong nha|phong ngu|phong khach|indoor)/.test(normalized)) {
        return 'Indoor';
    }
    return '';
};

const formatCurrency = (value) => (
    new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0,
    }).format(Number(value) || 0)
);

const formatGeminiReply = (value) => {
    const text = sanitizeMessage(value, 1400)
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/^\s*[\*\u2022]\s+/gm, '- ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();

    return text || EMPTY_REPLY;
};

const buildProductQuery = (message) => {
    const terms = getSearchTerms(message);
    const category = inferCategory(message);
    const filters = [];

    if (category) {
        filters.push({ category });
    }

    terms.forEach((term) => {
        const regex = new RegExp(escapeRegex(term), 'i');
        filters.push({ name: regex }, { description: regex }, { category: regex });
    });

    return filters.length ? { $or: filters } : {};
};

const formatProductContext = (products = []) => {
    if (!products.length) {
        return 'PRODUCT_CONTEXT: Không tìm thấy sản phẩm thật phù hợp trong cơ sở dữ liệu.';
    }

    const productLines = products.map((product, index) => {
        const stockText = product.countInStock > 0 ? `còn ${product.countInStock}` : 'hết hàng';
        const ratingText = product.rating ? `${product.rating}/5` : 'chưa có đánh giá';
        const description = sanitizeMessage(product.description, 150).replace(/\s+/g, ' ');

        return [
            `${index + 1}. ${product.name}`,
            `category: ${product.category}`,
            `giá: ${formatCurrency(product.price)}`,
            `tồn kho: ${stockText}`,
            `rating: ${ratingText}`,
            `mô tả: ${description}`,
        ].join(' | ');
    });

    return [
        'PRODUCT_CONTEXT: Dữ liệu sản phẩm thật của Urban Jungle. Chỉ tư vấn dựa trên danh sách này.',
        ...productLines,
    ].join('\n');
};

const getProductContext = async (message) => {
    try {
        const query = buildProductQuery(message);
        let products = await Product.find(query)
            .select('name category price countInStock rating description')
            .sort({ countInStock: -1, rating: -1, createdAt: -1 })
            .limit(PRODUCT_CONTEXT_LIMIT)
            .lean();

        if (!products.length && Object.keys(query).length) {
            products = await Product.find({})
                .select('name category price countInStock rating description')
                .sort({ countInStock: -1, rating: -1, createdAt: -1 })
                .limit(PRODUCT_CONTEXT_LIMIT)
                .lean();
        }

        return formatProductContext(products);
    } catch (error) {
        return `PRODUCT_CONTEXT: Chưa đọc được dữ liệu sản phẩm thật từ cơ sở dữ liệu. Lỗi: ${sanitizeMessage(error.message, 120)}`;
    }
};

const toGeminiHistory = (history = []) => {
    if (!Array.isArray(history)) {
        return [];
    }

    return history
        .slice(-8)
        .map((item) => {
            const text = sanitizeMessage(item.text || item.content, 2000);
            if (!text) {
                return null;
            }

            return {
                role: item.role === 'ai' || item.role === 'model' ? 'model' : 'user',
                parts: [{ text }],
            };
        })
        .filter(Boolean);
};

const isRetryableGeminiError = (error) => {
    const status = error.response?.status;
    return status === 429 || status === 503 || error.code === 'ECONNABORTED';
};

const getCandidateModels = (model) => (
    [model, DEFAULT_MODEL, ...FALLBACK_MODELS]
        .filter(Boolean)
        .filter((item, index, items) => items.indexOf(item) === index)
);

const askGemini = async ({ message, history }) => {
    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
    const cleanMessage = sanitizeMessage(message);

    if (!apiKey) {
        const error = new Error('Missing GEMINI_API_KEY in backend .env');
        error.statusCode = 500;
        throw error;
    }

    if (!cleanMessage) {
        const error = new Error('Message is required');
        error.statusCode = 400;
        throw error;
    }

    const productContext = await getProductContext(cleanMessage);
    const payload = {
        systemInstruction: {
            parts: [{
                text: [SYSTEM_INSTRUCTION, productContext].join('\n\n'),
            }],
        },
        contents: [
            ...toGeminiHistory(history),
            {
                role: 'user',
                parts: [{ text: cleanMessage }],
            },
        ],
        generationConfig: {
            maxOutputTokens: 480,
            temperature: 0.7,
            thinkingConfig: {
                thinkingBudget: 0,
            },
        },
    };

    let lastError;
    for (const candidateModel of getCandidateModels(model)) {
        try {
            const response = await axios.post(
                `${GEMINI_API_URL}/${candidateModel}:generateContent`,
                payload,
                {
                    timeout: REQUEST_TIMEOUT_MS,
                    headers: {
                        'Content-Type': 'application/json',
                        'x-goog-api-key': apiKey,
                    },
                }
            );

            const reply = response.data?.candidates?.[0]?.content?.parts
                ?.map((part) => part.text)
                .filter(Boolean)
                .join('\n')
                .trim();

            return formatGeminiReply(reply);
        } catch (error) {
            lastError = error;
            if (!isRetryableGeminiError(error)) {
                throw error;
            }
            await sleep(500);
        }
    }

    if (lastError) {
        lastError.statusCode = lastError.response?.status || 503;
        throw lastError;
    }

    const error = new Error('Gemini service is temporarily unavailable');
    error.statusCode = 503;
    throw error;
};

module.exports = {
    askGemini,
};
