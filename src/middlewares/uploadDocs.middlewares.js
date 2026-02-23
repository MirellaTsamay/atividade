
import createMulter from "../config/produto.multer.js";

export const uploadDocument = createMulter({
    folder:'documents',
    allowedTypes:[
        'application/pdf',
        'applications/msword',
        'applications/vnd.openxmlformats-officedocument.wordprocessingmml.document'
    ],
    fileSize:10 * 1024 *  1024

}).single('doc');