import ProductModel from "../../mongoose/productsPost/ProductModel.js";

const deleteProduct = (app) => {
    // app.delete('/productsPost', async (req, res) => {
    //     const { query } = req;
    //     console.log(query)
    //
    //     if (!query?.id){
    //         res.status(400).send({ messageError: "Id is required" });
    //     }
    //
    //     try {
    //         const data = await ProductModel.findByIdAndDelete(query?.id);
    //         console.log(data);
    //
    //         const postData = await ProductModel.find();
    //         res.status(200).send(postData);
    //     } catch (error) {
    //         console.error(error);
    //         res.status(500).send({ messageError: "Something went wrong" })
    //     }
    //
    // })
};

export default deleteProduct;