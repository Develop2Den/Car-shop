import ProductModel from "../../mongoose/productsPost/ProductModel.js";

const addProduct = (app) => {
    // app.post('/productsPost', async (req, res) => {
    //   if (!req.body.title || !req.body.text) {
    //       res.status(400).send({
    //           messageError: "title and text are required"
    //       })
    //   }
    //
    //   const { title, text } = req.body;
    //
    //   const newPost = new ProductModel({ title, text });
    //   const data = await newPost.save();
    //   res.status(200).send(data)
    // })
};

export default addProduct;