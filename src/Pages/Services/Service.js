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
                                justifyContent:'space-between',
                                alignItems:'center'
                            }}
                        >
                            <Box sx={{ flex: 1,display:'flex', justifyContent:'center' }}>
                                <img src={item.image} width="80%" alt="Service" />
                            </Box>
                            <Box sx={{ flex: 1.1, paddingLeft: 2 }}>
                                <Typography variant="h4" sx={{ fontWeight: 'bold',mb:1, textDecoration:'underline', textDecorationColor:'#FF8900',textDecorationThickness:'3px', textUnderlineOffset:'8px' }}>
                                    {item.title}
                                </Typography>
                                {item.paragraphs.map((para, idx) => (
                                    <ul key={idx} variant='body1' style={{paddingLeft:'0px'}}>
                                        {para}
                                    </ul>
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
