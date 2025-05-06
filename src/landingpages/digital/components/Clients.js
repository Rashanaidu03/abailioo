import React from "react";
import { Box, Typography } from "@mui/material";
import img1 from "../../assets/client1.png";
import img2 from "../../assets/client2.png";
import img3 from "../../assets/client3.png";
import img4 from "../../assets/client4.png";

const Clients = () => {
  return (
    <Box py={6} mb={6}>
      <Box pt={6}>
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            my: 2,
            color: "primary.main",
            fontWeight: 600,
          }}
        >
          Our Clients
        </Typography>
        <Typography
          variant="body1"
          color="textSecondary"
          sx={{ textAlign: "center", mb: 3 }}
        >
          Brands across the globe trust us
        </Typography>
      </Box>
      <Box
        sx={{
          overflow: "hidden",
          width: "100%",
          bgcolor: "#f8f8f8",
          py: 2,
          position: "relative",
        }}
      >
        {/* Row 1 - img1 scrolling left to right */}
        <Box
          sx={{
            display: "flex",
            whiteSpace: "nowrap",
            overflow: "hidden",
            position: "relative",
            mb: 3,
          }}
        >
          <Box sx={{ display: "flex", animation: "scroll 115s linear infinite" }}>
            {new Array(10).fill(img1).map((src, index) => (
              <Box
                key={index}
                component="img" loading='lazy' 
                src={src}
                alt={`img-${index}`}
                sx={{ width: "auto", height: 60, objectFit: "cover", mx: 1 }}
              />
            ))}
          </Box>
        </Box>

        {/* Row 2 - img2 scrolling right to left */}
        <Box
          sx={{
            display: "flex",
            whiteSpace: "nowrap",
            overflow: "hidden",
            position: "relative",
            mb: 3,
          }}
        >
          <Box
            sx={{ display: "flex", animation: "scrollReverse 145s linear infinite" }}
          >
            {new Array(10).fill(img2).map((src, index) => (
              <Box
                key={index}
                component="img"
                src={src}
                alt={`img-${index}`}
                sx={{ width: "auto", height: 60, objectFit: "cover", mx: 1 }}
              />
            ))}
          </Box>
        </Box>

        {/* Row 3 - img3 scrolling left to right */}
        <Box
          sx={{
            display: "flex",
            whiteSpace: "nowrap",
            overflow: "hidden",
            position: "relative",
            mb: 3,
          }}
        >
          <Box sx={{ display: "flex", animation: "scroll 115s linear infinite" }}>
            {new Array(10).fill(img3).map((src, index) => (
              <Box
                key={index}
                component="img"
                src={src}
                alt={`img-${index}`}
                sx={{ width: "auto", height: 60, objectFit: "cover", mx: 1 }}
              />
            ))}
          </Box>
        </Box>

        {/* Row 4 - img4 scrolling right to left */}
        <Box
          sx={{
            display: "flex",
            whiteSpace: "nowrap",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Box
            sx={{ display: "flex", animation: "scrollReverse 145s linear infinite" }}
          >
            {new Array(10).fill(img4).map((src, index) => (
              <Box
                key={index}
                component="img"
                src={src}
                alt={`img-${index}`}
                sx={{ width: "auto", height: 60, objectFit: "cover", mx: 1 }}
              />
            ))}
          </Box>
        </Box>

        {/* Keyframes for infinite scrolling */}
        <style>
          {`
          @keyframes scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }

          @keyframes scrollReverse {
            from { transform: translateX(-50%); }
            to { transform: translateX(0); }
          }
        `}
        </style>
      </Box>
    </Box>
  );
};

export default Clients;
 