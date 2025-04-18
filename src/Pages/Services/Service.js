import { Box, Typography, Paper, Container } from '@mui/material'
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
        <Container>
            <Box sx={{ paddingY: 3 }}>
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
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}
                            >
                                {item.image && <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                                    <img src={item.image} width="80%" alt="Service" draggable={false} />
                                </Box>}
                                <Box sx={{ flex: 1.1, paddingLeft: 2 }}>
                                    <Typography variant="h5" sx={{
                                        fontWeight: 'bold',
                                        lineHeight: 1.5,
                                        fontSize: '27px',
                                        mb: 1,
                                        '&::after': {
                                            content: '""',
                                            display: 'block',
                                            width: '100px',
                                            borderBottom: '3px solid #FF8900',
                                            marginBottom: '-3px'
                                        },
                                        textDecoration: 'none'
                                    }}>
                                        {item.title}
                                    </Typography>
                                    {item.paragraphs.map((para, idx) => (
                                        <div
                                            key={idx}
                                            style={{ paddingLeft: '0px' }}
                                            dangerouslySetInnerHTML={{ __html: para }}
                                        />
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
        </Container>
    )
}

export default Service
