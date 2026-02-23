import {Router} from "express";
import upoloadImage from "../middlewares/uploadImage.middleware.js";
import { uploadDocument } from "../middlewares/uploadDocs.middlewares.js";
import produtoController from "../controllers/produto.controller.js";

const produtoRoutes = Router();

produtoRoutes.post('/produtos/images', upoloadImage,produtoController.upload);
produtoRoutes.post('/produtos/docs', uploadDocument,produtoController.upload);


export default produtoRoutes