import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography} from "@mui/material";

import  ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// This component renders a simple FAQ section using Accordions
export default function AccordionDemo() {
  return (
    <>
    {/* You can se this FAQ or frequently ask question */} 
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
        {/* this is wher you can put your FAQ */} 
          <Typography>Question 1: What is a King piece?</Typography>
        </AccordionSummary>

        {/* This is the Description or the answer of your FAQ */}
        <AccordionDetails>
          <Typography>
           The king is the most important piece — the entire game revolves around protecting your king and attacking your opponent's.
          </Typography>
        </AccordionDetails>
      </Accordion>


      {/* This is just the FAQ */}
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
          <Typography>Question 2: What is the purpose of playing Chess?</Typography>
        </AccordionSummary>

        <AccordionDetails>
          <Typography>
            The purpose of playing chess is to checkmate the opponent’s king, which means placing it under attack with no way to escape. Every move in the game is made to protect your own king while trying to capture your opponent’s pieces and control the board.
            Beyond winning, chess helps develop important skills such as critical thinking, concentration, and decision-making. It also teaches patience, strategy, and creativity. Many people play chess not only to compete but also to enjoy the challenge and mental
            exercise it provides.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </>
  );
}
