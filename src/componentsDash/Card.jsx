import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { FaArrowRight } from "react-icons/fa";

export default function MediaControlCard() {
  const theme = useTheme();

  return (
    <Card sx={{ display: 'flex',backgroundColor:"#170062FF" ,color:"white"}}>
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <CardContent sx={{ flex: '1 0 auto' }}>
          <Typography component="div" variant="h5">
            Welcome back, Ahmed!
          </Typography>
          <Typography
            variant="subtitle1"
            component="div"
            // sx={{ color: 'text.secondary' }}
          >
            You have 3 study sessions today. Keep up the great momentum!
          </Typography>
        </CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', pl: 1, pb: 1 }}>
            <Button variant="contained" sx={{backgroundColor:"white",color:"#4F46E5FF"}}>
                <Link to={""}>Continue Learning <FaArrowRight/></Link>
        
      </Button>
        </Box>
      </Box>
      <CardMedia 
        component="img"
        sx={{ width:" 40%" }}
        image="src/assets/IMG_20260801_110214.png"
        alt="Live from space album cover"
      />
    </Card>
  );
}
