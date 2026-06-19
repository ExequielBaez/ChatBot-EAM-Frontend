export const getRandomImage = () => {
    const images = [
      'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744401746/CHATBOT-EAM_inicio_1_rtbsml.jpg',
      'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744401746/CHATBOT-EAM_inicio_2_ncqujf.jpg',
      'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744401746/CHATBOT-EAM_inicio_3_lneikf.jpg',
      'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744401746/CHATBOT-EAM_inicio_4_ngvjiy.jpg',
      'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744401746/CHATBOT-EAM_inicio_5_t56vy6.jpg',
      'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744401746/CHATBOT-EAM_inicio_6_umsalr.jpg',       
      'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744401747/CHATBOT-EAM_inicio_7_efzmrf.jpg',
      'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744401747/CHATBOT-EAM_inicio_8_tmrddt.jpg',     

    ];
    
    const randomIndex = Math.floor(Math.random() * images.length);
    console.log('Imagen random nro:',randomIndex)
    return images[randomIndex];
  };

  

 export default { getRandomImage };
  