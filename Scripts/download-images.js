const https = require('https');
const fs = require('fs');
const path = require('path');

const imageUrls = {
    // Men's Fashion
    'men-shirt-1.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/2127876/2017/11/23/11511431472633-Roadster-Men-Black-Regular-Fit-Solid-Casual-Shirt-8801511431472500-1.jpg',
    'men-shirt-2.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/7488102/2019/8/22/8002a744-0dad-4dbb-9481-cf0090134c3b1566454086786-Dennis-Lingo-Men-Pink-Slim-Fit-Solid-Casual-Shirt-9891566454-1.jpg',
    'men-shirt-3.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/10944602/2020/3/5/da4c1a83-987b-4afa-baad-f72039dbdedb1583385686526-Roadster-Men-Teal-Regular-Fit-Solid-Casual-Shirt-96115833856-1.jpg',
    
    // Women's Fashion
    'women-dress-1.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/11985624/2020/6/25/2f2e3507-09e0-4330-a9c5-34a2a2f74e841593065483501-SASSAFRAS-Women-Dresses-2591593065481678-1.jpg',
    'women-dress-2.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/12894068/2020/12/3/15de92f0-3a8c-47fe-8e4c-49f2143c66341606978803317-all-about-you-Women-Dresses-1261606978801357-1.jpg',
    'women-dress-3.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/11985640/2020/6/25/208ade21-9a5e-4083-a4af-acde1cf0008e1593065472803-SASSAFRAS-Women-Dresses-1131593065471228-1.jpg',
    
    // Kids Fashion
    'kids-dress-1.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/14783300/2021/7/12/5def4d63-e82c-41ab-8664-e03412535af01626099256097-HM-Girls-White--Pink-Printed-Dress-9341626099255500-1.jpg',
    'kids-dress-2.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/15595386/2021/9/24/1fe5cf99-7dd5-401d-a3c2-97bd814688091632483257847KidsClothingSet1.jpg',
    
    // Home & Living
    'home-bedsheet-1.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/12067992/2020/9/30/1d6c0498-6396-4582-8065-51015b9918ce1601461051494-SPACES-Unisex-Bedsheets-9611601461050392-1.jpg',
    'home-cushion-1.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/15520550/2021/9/19/f1f4d3f3-e1cf-43f7-9f25-6b57968577f61632023538902StoryHome-Set-of-5-Grey-Solid-16x16-Cushion-Covers-5591632023-1.jpg',
    'home-decor-1.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/16419286/2021/12/8/27947a9d-07e8-4aae-9eab-2a8d6a2810a31638954667785HomeCentreSetof3GoldMetallicSolidDecorative1.jpg',
    
    // Beauty Products
    'beauty-lipstick-1.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/1962848/2018/12/14/11a3e967-abac-4192-8b85-a0d8265a1f8f1544786451134-Lakme-9-to-5-Weightless-Matte-Mousse-Lip--Cheek-Color---Plum-1.jpg',
    'beauty-foundation-1.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/11632876/2020/6/17/81f412dd-c09c-494a-9e26-a23dc40deb841592377520841-Maybelline-New-York-127-Nude-Beige-Fit-Me-Matte--Poreless-Fou-1.jpg',
    'beauty-powder-1.jpg': 'https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/10683818/2020/4/8/3cea9006-a2d9-484c-a84a-456c7bc05c8d1586326461277-MAC-Studio-Fix-Powder-Plus-Foundation---NC25-15-g-49115863264-1.jpg'
};

// Ensure the images directory exists
const imagesDir = path.join(__dirname, 'images');
if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir);
}

// Download images
Object.entries(imageUrls).forEach(([filename, url]) => {
    const filePath = path.join(imagesDir, filename);
    const file = fs.createWriteStream(filePath);
    
    https.get(url, response => {
        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log(`Downloaded: ${filename}`);
        });
    }).on('error', err => {
        fs.unlink(filePath, () => {}); // Delete the file if there was an error
        console.error(`Error downloading ${filename}: ${err.message}`);
    });
});
