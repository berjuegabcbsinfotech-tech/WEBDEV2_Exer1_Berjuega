import React from "react";
import { List, ListItem, ListItemText, ListItemAvatar, Avatar } from "@mui/material";

export default function ListDemo() {
  return (
    <List sx={{ display: "flex" }}>
      {/* Magnus Carlsen */}
      <ListItem sx={{ maxWidth: 600 }}>
        <ListItemAvatar>
          <Avatar
            src="https://i.pinimg.com/1200x/1b/e2/d5/1be2d5d77dc682e37e47f3044e4a476f.jpg"
            alt="Magnus Carlsen"
          />
        </ListItemAvatar>
        <ListItemText
          primary="Sven Magnus Øen Carlsen"
          secondary="Chess Grandmaster"
        />
      </ListItem>

      {/* Garry Kasparov */}
      <ListItem>
        <ListItemAvatar>
          <Avatar
            src="https://static01.nyt.com/images/2020/12/19/arts/18kasparov-music-1/18kasparov-music-1-superJumbo.jpg?quality=75&auto=webp"
            alt="Garry Kasparov"
          />
        </ListItemAvatar>
        <ListItemText
          primary="Garry Kimovich Kasparov"
          secondary="Chess Grandmaster"
        />
      </ListItem>

      {/* Hikaru Nakamura */}
      <ListItem>
        <ListItemAvatar>
          <Avatar
            src="https://images.wsj.net/im-45405832?width=700&size=1.501"
            alt="Hikaru Nakamura"
          />
        </ListItemAvatar>
        <ListItemText
          primary="Hikaru Nakamura"
          secondary="Chess Grandmaster, Online Chess Streamer"
        />
      </ListItem>
    </List>
  );
}

// This component displays a horizontal list of famous chess grandmasters with their photos and brief titles.
