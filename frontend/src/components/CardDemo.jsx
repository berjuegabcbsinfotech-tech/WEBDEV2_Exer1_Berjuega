import React from "react";
import {Card, CardContent, CardMedia, Typography, Button, CardActions} from "@mui/material";

export default function CardDemo(){
    return(
        <Card  sx={{maxWidth: 500 }}>
            {/* This is the image section of our Card */}
            <CardMedia
                component="img"
                height="250"
                image="https://images.stockcake.com/public/6/e/4/6e4481af-b066-47e0-b718-e51d6a64d5a1_large/illuminated-chess-set-stockcake.jpg"
                alt="Sample Product"
            />
            <CardContent>
                {/* This is where you can put your Title and Description */}
                <Typography gutterBottom variant="h5">
                    Chess
                </Typography>
                <Typography variant="body2" color="text.secondary">
                   Chess originated in India around the 6th century, where it was called “Chaturanga”, meaning “four divisions of the army” (infantry, cavalry, elephants, and chariots),
                   which later evolved into pawns, knights, bishops, and rooks. The 64-square board likely developed from earlier Indian and Persian games and symbolizes an 8×8 battlefield.
                </Typography>
            </CardContent>
            <CardActions sx={{justifyContent: "center"}}>
                {/* This is a action buttons */}
                <Button variant= "contained" size="small" >Share</Button>
                <Button variant="contained" size="small">Learn more</Button>
            </CardActions>
        </Card>
    );
}