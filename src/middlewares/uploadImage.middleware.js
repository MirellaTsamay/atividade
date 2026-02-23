import createMulter from "../config/produto.multer.js";

const upoloadImage = createMulter({
    folder:'images',
    allowedTypes: ['image/jpeg','image/jpg', 'image/png'],
    fileSize: 10 * 1024 *1024 //10megabytes

}).single('image');

export default upoloadImage;