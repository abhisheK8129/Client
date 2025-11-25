import Img1 from "../Spotify-assets/Song images/Img-1.jpeg";
import Img2 from "../Spotify-assets/Song images/img-2.jpeg";
import Img3 from "../Spotify-assets/Song images/img-3.jpeg";
import Img4 from "../Spotify-assets/Song images/img-4.jpeg";
import Img5 from "../Spotify-assets/Song images/img-5.jpeg";
import Img6 from "../Spotify-assets/Song images/img-6.jpeg";
import Img7 from "../Spotify-assets/Song images/img-7.jpeg";
import Img8 from "../Spotify-assets/Song images/img-8.jpeg";
import chart1 from "../Spotify-assets/Featured Charts/Top 50 india.jpg";
import chart2 from "../Spotify-assets/Featured Charts/Top global songs.jpg";
import chart3 from "../Spotify-assets/Featured Charts/Top Songs india.jpg";
import chart4 from "../Spotify-assets/Featured Charts/Top-50 global.jpg";
import chart5 from "../Spotify-assets/Featured Charts/Viral 50 india.jpg";
import chart6 from "../Spotify-assets/Featured Charts/Viral 50.jpg";
import song1 from "../Spotify-assets/Songs/Raat-Bhar.mp3";
import song2 from "../Spotify-assets/Songs/Deewaniyat.mp3";
import song3 from "../Spotify-assets/Songs/Mera-Hua.mp3";
import song4 from "../Spotify-assets/Songs/Dhurandhar.mp3";
import song5 from "../Spotify-assets/Songs/Boyfriend.mp3";
import song6 from "../Spotify-assets/Songs/Tere-Ishk-Mein.mp3";
import song7 from "../Spotify-assets/Songs/Khoobsurat.mp3";
import song8 from "../Spotify-assets/Songs/Charmer.mp3";
import artist1 from "../Spotify-assets/Artist Images Section/Artist-1.jpeg";
import artist2 from "../Spotify-assets/Artist Images Section/Artist-2.jpeg";
import artist3 from "../Spotify-assets/Artist Images Section/Artist-3.jpeg";
import artist4 from "../Spotify-assets/Artist Images Section/Artist-4.jpeg";
import artist5 from "../Spotify-assets/Artist Images Section/Artist-5.jpeg";
import artist6 from "../Spotify-assets/Artist Images Section/Artist-6.jpeg";
import artist7 from "../Spotify-assets/Artist Images Section/Artist-7.jpeg";
import artist8 from "../Spotify-assets/Artist Images Section/Artist-8.jpeg";

export const FeaturedCharts = [
  {
    id: 0,
    name: "Top Songs Global",
    image: chart2,
    description:
      "Your weekly update of the most played tracks right now - Global.",
    bgColor: "#773795",
  },
  {
    id: 1,
    name: "Top Songs India",
    image: chart3,
    description: "Your weekly update of the most played tracks",
    bgColor: "#9d1b0b",
  },
  {
    id: 2,
    name: "Top 50 GLOBAL",
    image: chart4,
    description:
      "Your daily update of the most played tracks right now - Global.",
    bgColor: "#17375f",
  },
  {
    id: 3,
    name: "Top 50 India",
    image: chart1,
    description:
      "Your daily update of the most played tracks right now - Global.",
    bgColor: "#0d6149",
  },
  {
    id: 4,
    name: "Viral 50 GLOBAL",
    image: chart6,
    description:
      "Your daily update of the most viral tracks right now - Global.",
    bgColor: "#008f4e",
  },
  {
    id: 5,
    name: "Viral 50 INDIA",
    image: chart5,
    description:
      "Your daily update of the most viral tracks right now - Global.",
    bgColor: "#055647",
  },
];

export const songsData = [
  {
    id: 0,
    name: "Raat Bhar",
    description: 'Raat Bhar (From "De De Pyaar De 2")',
    artistName1: "Aditya Rikhari,",
    artistName2: " Payal Dev,",
    artistName3: " Aditya Dev",
    image: Img1,
    file: song1,
    duration: "3:12",
  },
  {
    id: 1,
    name: "Deewaniyat",
    description:
      'Deewaniyat (From "Ek Deewane Ki Deewaniyat") (Original Motion Picture Soundtrack)',
    image: Img2,
    artistName1: "Vishal Mishra,",
    artistName2: "Kaushik-Guddu,",
    artistName3: "Kunaal Vermaa",
    file: song2,
    duration: "4:17",
  },
  {
    id: 2,
    name: "Mera-Hua",
    description:
      'Mera Hua (From "Ek Deewane Ki Deewaniyat") (Original Motion Picture Soundtrack)',
    image: Img3,
    artistName1: "Annkur R Pathakk,",
    artistName2: "Sachin Urmtosh",
    file: song3,
    duration: "3:43",
  },
  {
    id: 3,
    name: "Dhurandhar",
    description: 'Dhurandhar - Title Track (From "Dhurandhar")',
    image: Img4,
    artistName1: "Shashwat Sachdev,",
    artistName2: "Hanumankind,",
    artistName3: "Jasmine Sandlas",
    file: song4,
    duration: "2:35",
  },
  {
    id: 4,
    name: "Boyfriend",
    description: "Boyfriend",
    image: Img5,
    artistName1: "Karan Aujla,",
    artistName2: "Ikky",
    file: song5,
    duration: "2:40",
  },
  {
    id: 5,
    name: "Tere-Ishk-Mein",
    description: 'Tere Ishk Mein (From "Tere Ishk Mein")',
    image: Img6,
    artistName1: "A.R. Rahman,",
    artistName2: "Arijit Singh,",
    artistName3: "Irshad Kamil",
    file: song6,
    duration: "5:50",
  },
  {
    id: 6,
    name: "Khoobsurat",
    description:
      'Khoobsurat (From "Ek Deewane Ki Deewaniyat") (Original Motion Picture Soundtrack)',
    image: Img7,
    artistName1: "Kunaal Vermaa,",
    artistName2: "Jubin Nautiyal",
    file: song7,
    duration: "4:17",
  },
  {
    id: 7,
    name: "Charmer",
    description: "Charmer",
    image: Img8,
    artistName1: "Diljit Dosanjh,",
    artistName2: "Avvy Sra,",
    artistName3: "Raj Ranjodh",
    file: song8,
    duration: "2:55",
  },
];

// export const artistData = [



export const artistData = [
  {
    id: 0,
    name: "Pritam",
    descripiton: "Artist",
    image: artist1,
    artistBgColor: "#505252",
    songList: [ 
      {
        id: "s1",
        name: "Raat Bhar",
        artistName: "Pritam",
        file: song1,
        duration: "3:12",
        img: Img1,
      },
      {
        id: "s2",
        name: "Deewaniyat",
        artistName: "Pritam",
        file: song2,
        duration: "3:12",
        img: Img2,
      },
    ],
  },
  {
    id: 1,
    name: "A.R. Rahman",
    descripiton: "Artist",
    image: artist2,
    artistBgColor: "#035da5",
    songList: [
      {
        id: "s3",
        artistName: "A.R. Rahman",
        name: "Mera-Hua",
        file: song3,
        duration: "3:43",
        img: Img3,
      },
      {
        id: "s4",
        name: "Dhurandhar",
        artistName: "A.R. Rahman",
        file: song4,
        duration: "2:35",
        img: Img4,
      },
    ],
  },
  {
    id: 2,
    name: "Arijit Singh",
    descripiton: "Artist",
    image: artist3,
    artistBgColor: "#fd955b",
    songList: [
      {
        id: "s5",
        name: "Tere-Ishk-Mein",
        artistName: "Arijit Singh",
        file: song6,
        duration: "5:50",
        img: Img6,
      },
    ],
  },
  {
    id: 3,
    name: "Sachin-Jigar",
    descripiton: "Artist",
    image: artist4,
    artistBgColor: "#f2efea",
    songList: [
      {
        id: "s6",
        name: "Khoobsurat",
        artistName: "Sachin-Jigar",
        file: song7,
        duration: "4:17",
        img: Img7,
      },
      {
        id: "s7",
        name: "Charmer",
        artistName: "Sachin-Jigar",
        file: song8,
        duration: "2:55",
        img: Img8,
      },
    ],
  },
  {
    id: 4,
    name: "Vishal-Shekhar",
    descripiton: "Artist",
    image: artist5,
    artistBgColor: "#bfbec0",
    songList: [
      {
        id: "s8",
        name: "Khoobsurat",
        artistName: "Vishal-Shekhar",
        file: song7,
        duration: "4:17",
        img: Img7,
      },
      {
        id: "s9",
        name: "Charmer",
        artistName: "Vishal-Shekhar",
        file: song8,
        duration: "2:55",
        img: Img8,
      },
    ],
  },
  {
    id: 5,
    name: "Atif Aslam",
    descripiton: "Artist",
    image: artist6,
    artistBgColor: "#f2f6f9",
    songList: [
      {
        id: "s10",
        name: "Khoobsurat",
        artistName: "Atif Aslam",
        file: song7,
        duration: "4:17",
        img: Img7,
      },
      {
        id: "s11",
        name: "Charmer",
        artistName: "Atif Aslam",
        file: song8,
        duration: "2:55",
        img: Img8,
      },
    ],
  },
  {
    id: 6,
    name: "Anirudh Ravichander",
    descripiton: "Artist",
    artistBgColor: "#aacad9",
    image: artist7,
    songList: [
      {
        id: "s12",
        name: "Khoobsurat",
        artistName: "Anirudh Ravichander",
        file: song7,
        duration: "4:17",
        img: Img7,
      },
      {
        id: "s13",
        name: "Charmer",
        artistName: "Anirudh Ravichander",
        file: song8,
        duration: "2:55",
        img: Img8,
      },
    ],
  },
  {
    id: 7,
    name: "Yo Yo Honey Singh",
    descripiton: "Artist",
    artistBgColor: "#b8aa9d",
    image: artist8,
    songList: [
      {
        id: "s14",
        name: "Khoobsurat",
        artistName: "Yo Yo Honey Singh",
        file: song7,
        duration: "4:17",
        img: Img7,
      },
      {
        id: "s15",
        name: "Charmer",
        artistName: "Yo Yo Honey Singh",
        file: song8,
        duration: "2:55",
        img: Img8,
      },
    ],
  },
];




