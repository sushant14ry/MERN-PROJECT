import { Router } from "express";
import { downloadFile, uploadFile } from "../Controller/storage.controller";

const StorageRouter = Router();

StorageRouter.post('/download',downloadFile)
StorageRouter.put('/upload',uploadFile)

export default StorageRouter