import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

const bull = (
  <Box
    component="span"
    sx={{ display: "inline-block", mx: "2px", transform: "scale(0.8)" }}
  >
    •
  </Box>
);

export default function BasicCard() {
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Typography gutterBottom sx={{ color: "text.secondary", fontSize: 14 }}>
          Monthly Progress
        </Typography>
        <Typography variant="h5" component="div" sx={{ display: "flex" }}>
          72%<p>+5% this week</p>
        </Typography>
        <Typography sx={{ color: "text.secondary", mb: 1.5, display: "flex" }}>
          <div>Curriculum coverage</div>
          <div>216/300 topics</div>
        </Typography>
        <Typography variant="body2">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "75%" }}></div>
          </div>
          <br />
          <div style={{ display: "flex" ,gap:"10px" }}>
          <div >
            <h6>Time Spent</h6>
            <h3>24.5 hrs</h3>
          </div>
          <div>
            <h6>XP Earned</h6>
            <h3>12,450</h3>
          </div></div>
        </Typography>
      </CardContent>

      {/* <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions> */}
    </Card>
  );
}
