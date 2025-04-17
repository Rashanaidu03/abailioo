import { Box, Typography, Paper } from '@mui/material'
import React from 'react'
import Data from '../../Data'
import { useLocation } from 'react-router-dom'
import image from '../../Assets/Images/Service-background.png'

const Service = () => {
    const location = useLocation()
    console.log(location.pathname)

    // Filter data based on the current pathname
    const filterData = Data.filter((val) => val.slugName === location.pathname)
    console.log(filterData)

    return (
        <Box sx={{ padding: 3 }}>
            {filterData.length > 0 ? (
                filterData.map((item, index) => {
                    console.log(index + 1)
                    const isOdd = (index + 1) % 2 !== 0

                    return (
                        <Paper
                            key={index}
                            sx={{
                                padding: 2,
                                marginBottom: 3,
                                display: 'flex',
                                flexDirection: isOdd ? 'row-reverse' : 'row',
                            }}
                        >
                            <Box sx={{ flex: 1 }}>
                                <img src={image} width="100%" alt="Service" />
                            </Box>
                            <Box sx={{ flex: 2, paddingLeft: 2 }}>
                                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                                    {item.title}
                                </Typography>
                                {item.paragraphs.map((para, idx) => (
                                    <Typography key={idx} variant='body1'>
                                        {para}
                                    </Typography>
                                ))}
                            </Box>
                        </Paper>
                    )
                })
            ) : (
                <Typography variant="h6" color="textSecondary">
                    No content found for this service.
                </Typography>
            )}
        </Box>
    )
}

export default Service
