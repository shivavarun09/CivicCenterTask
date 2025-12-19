import React from "react";
import { Box, Typography } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const logos = [
"https://www.havenark.in/assets/edex-logo.CMvfAenP.jpg",
"https://www.havenark.in/assets/yourstory-logo.uvyRKD6b.png",
"https://www.havenark.in/assets/s-logo.DTpNdBSx.jpg",
"https://www.havenark.in/assets/s-logo.DTpNdBSx.jpg",
"https://www.havenark.in/assets/s-logo.DTpNdBSx.jpg",
"https://www.havenark.in/assets/edex-logo.CMvfAenP.jpg",
"https://www.havenark.in/assets/yourstory-logo.uvyRKD6b.png",
"https://www.havenark.in/assets/s-logo.DTpNdBSx.jpg",
];

export default function FeaturedCarousel() {
  return (
    <Box
      sx={{
        py: 5,
        bgcolor: "#fafafa",
        borderTop: "1px solid #eee",
        borderBottom: "1px solid #eee",
      }}
    >
      {/* Heading */}
      <Typography
        textAlign="center"
        color="text.secondary"
        fontSize={14}
        mb={3}
      >
        As featured in
      </Typography>

      {/* Carousel */}
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop
        slidesPerView={5}
        spaceBetween={30}
        breakpoints={{
          0: { slidesPerView: 2 },
          600: { slidesPerView: 3 },
          900: { slidesPerView: 5 },
        }}
      >
        {logos.map((logo, index) => (
          <SwiperSlide key={index}>
            <Box
              sx={{
                height: 60,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: 0.7,
                transition: "0.3s",
                "&:hover": {
                  opacity: 1,
                },
              }}
            >
              <Box
                component="img"
                src={logo}
                alt="media-logo"
                sx={{
                  maxHeight: 40,
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
              />
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
