import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    name: String,
    color: String,
    article: String,
    price: String,
    url:String,
    cart: {
        count: String,
        inCart: Boolean,
    },
    isFavorite: Boolean,
});

export default ProductSchema;