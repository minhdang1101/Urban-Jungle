import React, { useState } from "react";
import { Star } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import productService from "../../services/productService";
import { Link } from "react-router-dom";

const ProductReviews = ({ product }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("reviews");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);


  if (!product) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Please select a rating");
      return;
    }

    setSubmitting(true);
    try {
      await productService.createProductReview(product._id || product.id, {
        rating,
        comment,
        name: user.full_name,
        user: user._id
      });
      alert("Review submitted successfully!");
      setComment("");
      setRating(0);
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto py-10 px-4 font-sans text-gray-700 bg-white">
      <div className="flex gap-8 border-b border-gray-200 mb-8">
        <button
          onClick={() => setActiveTab("description")}
          className={`pb-2 text-lg font-bold transition-colors ${activeTab === "description"
            ? "text-black border-t-2 border-t-black -mt-[2px]"
            : "text-gray-400 hover:text-black"
            }`}
        >
          Description
        </button>
        <button
          onClick={() => setActiveTab("reviews")}
          className={`pb-2 text-lg font-bold transition-colors ${activeTab === "reviews"
            ? "text-black border-t-2 border-[#6A9739] -mt-[1px]"
            : "text-gray-400 hover:text-black"
            }`}
        >
          Reviews ({product.reviews?.length || 0})
        </button>
      </div>

      {activeTab === "description" ? (
        <div className="text-gray-600 animate-in fade-in duration-300 leading-relaxed">
          {product.description}
        </div>
      ) : (
        <div className="animate-in fade-in duration-300">
          {(product.reviews?.length === 0) ? (
            <p className="mb-8 text-gray-600">There are no reviews yet.</p>
          ) : (
            <div className="space-y-6 mb-8">
              {product.reviews?.map((review) => (
                <div key={review._id} className="border-b pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < review.rating ? "currentColor" : "none"}
                        />
                      ))}
                    </div>
                    <span className="font-bold text-sm">{review.name}</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">
                    {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : ""}
                  </p>
                  <p className="text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
          )}

          <div className="border border-gray-200 p-6 md:p-8">
            <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
              Write a review for "{product.name}"
            </h3>

            {!user ? (
              <p className="text-sm text-gray-500 mb-6">
                Please <Link to="/login" className="text-[#6A9739] font-bold hover:underline">login</Link> to write a review.
              </p>
            ) : (
              <>
                <p className="text-sm text-gray-500 mb-6">
                  Your email address will not be published. Required fields are marked <span className="text-red-500">*</span>
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Your rating <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="transition-transform hover:scale-110 focus:outline-none"
                          onMouseEnter={() => setHover(star)}
                          onMouseLeave={() => setHover(0)}
                          onClick={() => setRating(star)}
                        >
                          <Star
                            size={20}
                            fill={star <= (hover || rating) ? "yellow" : "none"}
                            className={
                              star <= (hover || rating)
                                ? "text-yellow-100"
                                : "text-gray-400"
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Review Textarea */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Your review <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full border border-gray-300 rounded-sm p-3 focus:outline-none focus:border-[#6A9739] transition-colors"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#8BC34A] text-white font-bold py-3 px-8 rounded-full hover:bg-[#7cb342] transition-colors uppercase text-sm tracking-wide disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductReviews;
