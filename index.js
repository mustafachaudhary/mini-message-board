import express from 'express';
import rightDate from './dateformatter.js';

const app = express();
app.use(express.static('public'));

app.set('view engine', 'ejs');
const messages = [
  {
    text: "I feel lethal, on the verge of frenzy. I think my mask of sanity is about to slip",
    user: "Bateman, Patrick",
    added: rightDate(new Date())
  },
  {
    text: "Women—they have minds, and they have souls, as well as just hearts. And they've got ambition, and they've got talent, as well as just beauty. I'm so sick of people saying that love is all a woman is fit for",
    user: "March, Jo",
    added: rightDate(new Date())
  },
  {
    text: 'Which would be worse: to live as a monster, or to die as a good man?',
    user: 'Daniels, Teddy',
    added: rightDate(new Date())
  },
  {
    text: "Where's my feminine literature",
    user: 'Mustafa, Hasan',
    added: rightDate(new Date())
  },
  {
    text: "I'm Batman",
    user: 'Batman',
    added: rightDate(new Date())
  }
];

app.get('/', (req, res) => {
  res.render('pages/index', {messages})
})
app.get('/new', (req, res) => {
  res.render('pages/new')
})
app.use(express.urlencoded({ extended: true }));
app.post('/new', (req, res) => {
  messages.push({
    text: req.body.text,
    user: req.body.user,
    added: rightDate(new Date())
  })
  res.redirect('/')
})
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
