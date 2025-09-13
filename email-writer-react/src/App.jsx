
import './App.css'
import { useState } from 'react';

import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import { Button, CircularProgress, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';



function App() {
const [emailContent, setEmailContent] = useState('');
const [tone, setTone] = useState('');
const [generatedReply, setGeneratedReply] = useState('');
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');

const handleSubmit = async () => {

};
  return (
    <Container maxWidth="md" sx={{py:4}}>
      <Typography variant='h3'component="h1" gutterBottom>
        Email Reply Generator
      </Typography>
      <Box sx={{ mx:3 }}>
        <TextField 
          fullWidth
          multiline
          rows={6}
          variant='outlined'
          label="Original Email Content"
          value={emailContent || ''}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{ mb:2 }}/>

          <FormControl fullWidth sx={{mb:2}}>
            <InputLabel>Tone(optional)</InputLabel>
            <Select 
               value={tone || ''}
              label={"Tone(optional)"}
              onChange={(e) => setTone(e.target.value)}>
                <MenuItem value="">None</MenuItem>
                <MenuItem value="professional">Professional</MenuItem>
                <MenuItem value="casual">Casual</MenuItem>
                <MenuItem value="friendly">friendly</MenuItem>
            </Select>
          </FormControl>

        <Button
          variant='contained'
          onClick={handleSubmit}
          disabled={!emailContent || loading}
          fullWidth>
          {loading ? <CircularProgress size={24}/>:"Generate Reply"}
          </Button>  

      </Box>

      {error && (
  <Typography color="error" sx={{ mb: 2 }}>
    {error}
  </Typography>
)}

    </Container>
  );
}




export default App
