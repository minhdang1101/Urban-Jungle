# Sử dụng Node.js phiên bản nhẹ (alpine)
FROM node:18-alpine

# Thiết lập thư mục làm việc trong container
WORKDIR /app

# Copy file package.json và package-lock.json trước
# (Làm bước này trước để tận dụng Docker cache, giúp build nhanh hơn khi code thay đổi)
COPY package*.json ./

# Cài đặt các dependencies
RUN npm install

# Copy toàn bộ code nguồn vào container
COPY . .

# Mở port 5173
EXPOSE 5173

# Lệnh chạy ứng dụng khi container khởi động
CMD ["npm", "run", "dev"]