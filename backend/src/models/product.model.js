import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 50,
  },
  description: {
    type: String,
    required: true,
    minlength: 20,
    maxlength: 500,
  },
  images: {
    type: [{ type: String }],
    validate: {
      validator: (images) => images.length <= 5,
      message: "You can upload a maximum of 5 images.",
    },
  },
  price: {
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      enum: ["USD", "INR"],
      default: "INR",
    },
  },
  sizes: [
    {
      size: {
        type: String,
        enum: ["XS", "S", "M", "L", "XL", "XXL"],
        required: true,
      },
      stock: {
        type: Number,
        min: 0,
        default: 0,
      },
    },
  ],
  seller: {
    type: mongoose.Types.ObjectId,
    ref: "users",
    required: true,
  },
  published: {
    type: Boolean,
    default: false,
  },
});

const productModel = mongoose.model("products", productSchema);
export default productModel;
