/* ===================== EDIT ME =====================
   One entry per QR code, in hunt order. Every code gives the player one puzzle piece,
   so the number of entries is the number of codes AND puzzle pieces.
   Code 1 is the starting card you hand to the player; the last clue points to the real gift.

   spot  = where YOU hide this card (shown only on the print page and in test mode)
   clue  = the riddle that sends her to the NEXT hiding spot
   tease = optional: a funny line just for this code (otherwise one from TEASES)
   token = secret code in the QR link. Change it and you must reprint that card.
*/
export const STEPS = [
  {token:"s7qk2m", spot:"Hand it over at breakfast",
   tease:"Somewhere in this house, a gift has been cut into 34 pieces. Find them all and it will put itself back together.",
   clue:"Your first piece is chilling out. Literally. Look where the cheese and the butter live."},
  {token:"p3x9wd", spot:"Fridge, butter shelf",
   clue:"Time for a nap? Lift the place where your dreams land every night."},
  {token:"h8nv4c", spot:"Under her pillow",
   clue:"Round and round it goes, eating socks for fun. Peek inside before the spin is done."},
  {token:"t2je6r", spot:"Inside the washing machine",
   clue:"Walk this way. The next piece is hiding where your feet start every adventure."},
  {token:"m5ua8z", spot:"Inside her favourite shoe by the door",
   clue:"Smile! Look behind the thing that keeps that smile minty fresh."},
  {token:"k9fb3q", spot:"Bathroom cabinet, behind the toothpaste",
   clue:"Some stories have a twist. Open the book you always say you will finish."},
  {token:"w4rc7n", spot:"Bookshelf, inside a book",
   clue:"The comfiest spot in the house has a secret. Dig between the cushions like you're hunting for coins."},
  {token:"d6yh2v", spot:"Under a sofa cushion",
   clue:"Morning starts here. Check where the coffee (or tea) lives."},
  {token:"r8lm5x", spot:"Coffee and tea cupboard",
   clue:"Ding! Something is heating up. Peek inside the little box that beeps."},
  {token:"yn4w9h", spot:"Inside the microwave",
   clue:"Welcome! Or is it? Look under the thing that says hello to every visitor."},
  {token:"onuzss", spot:"Under the doormat",
   clue:"Brrr. Put your hand in the pocket of the coat that keeps you warm."},
  {token:"ipri89", spot:"Coat pocket in the hallway",
   clue:"Your favourite series has a backstage. Look behind the big black screen."},
  {token:"nbgzs6", spot:"Behind the TV",
   clue:"Hot stuff! Slip your hand into the kitchen's most heat-proof glove."},
  {token:"6e529y", spot:"Inside an oven glove",
   clue:"Every roll has its secret. Check the toilet paper stash. Yes, really."},
  {token:"l42ck6", spot:"With the spare toilet rolls",
   clue:"Dirty little secret: dig into the laundry basket. Hold your nose."},
  {token:"o8v3u5", spot:"Bottom of the laundry basket",
   clue:"Fork it over! Open the drawer full of spoons and forks."},
  {token:"kaxphl", spot:"Cutlery drawer",
   clue:"Socks appeal. Open the drawer where pairs go to get lost."},
  {token:"sn8m9s", spot:"Sock drawer",
   clue:"Use your loaf. Look where the bread sleeps."},
  {token:"g43irw", spot:"Bread bin",
   clue:"Even colder than the first one. Brave the freezer, ice queen."},
  {token:"aby0g5", spot:"Freezer",
   clue:"Say cheese! Look behind a framed photo on the wall."},
  {token:"e7c0wu", spot:"Behind a framed photo",
   clue:"Pack your bags! Search the bag you carry every day."},
  {token:"fgdynn", spot:"Her everyday bag",
   clue:"Monsters live under the bed. Today they are guarding a puzzle piece."},
  {token:"yluz5o", spot:"Under the bed",
   clue:"Sing it loud! The next piece is where you give your best concerts."},
  {token:"9lexol", spot:"In the shower",
   clue:"Grow up! Look beside a plant pot. No digging required."},
  {token:"pbnre1", spot:"Next to a plant pot",
   clue:"One of these is not a banana. Check the fruit bowl."},
  {token:"xod2mt", spot:"Fruit bowl",
   clue:"Game on! Check the shelf where the board games live."},
  {token:"duswqz", spot:"Board games shelf",
   clue:"Clean plate club. Open the dishwasher."},
  {token:"snfq08", spot:"Inside the dishwasher",
   clue:"Spice up your life. Look among the spices."},
  {token:"4aodxe", spot:"Spice rack",
   clue:"Throw in the towel? Never. Look in the towel cupboard."},
  {token:"git7cp", spot:"Towel cupboard",
   clue:"Breakfast of champions: dig into the cereal box."},
  {token:"47v5gg", spot:"Inside a cereal box",
   clue:"Back to work! Open the desk drawer."},
  {token:"xoi54p", spot:"Desk drawer",
   clue:"Something sparkly! Open your jewellery box."},
  {token:"e77s2b", spot:"Jewellery box",
   clue:"Hot air coming through. Find the hairdryer."},
  {token:"55kcd7", spot:"Next to the hairdryer",
   clue:"The real one is not a puzzle. Go find the person who planned all this and ask for a birthday hug. It's in their hands."}
];

/* Funny lines shown as she collects pieces, used in turn.
   {n} = pieces found, {left} = still hidden, {total} = all pieces. */
export const TEASES = [
  "Piece {n}! It is purple. Could be a grape, an aubergine or a very small dinosaur.",
  "{left} to go. We promise it is not a bag of grapes.",
  "Detectives say: rounded corners are suspicious.",
  "It is shiny. It is purple. It is still a mystery.",
  "If you think you know what it is, you are probably wrong. Probably.",
  "Is it a purple sofa? A purple llama? Keep going.",
  "Piece {n}. You {n}, hiding spots 0.",
  "Not a hint, but it does not need watering.",
  "The suspense is unbearable. For us, anyway.",
  "Plot twist: there is no plot twist. Only more pieces.",
  "{n} of {total}. You are basically a professional now.",
  "Purple again? Suspicious.",
  "Warmer... warmer... colder. Just kidding, keep going.",
  "Fun fact: this hunt has {total} pieces. Somebody really planned this.",
  "Your detective badge is in the post.",
  "Your legs are getting a birthday workout. {left} pieces left."
];

export const GIFT = "a brand-new iPhone 18 Pro Max in purple";

/* The player's first name, used in greetings ("Happy birthday, Sam!").
   It is read from VITE_PLAYER_NAME so the name never has to live in the repo:
   - locally: put  VITE_PLAYER_NAME=Sam  in a file called .env.local (git ignores it)
   - GitHub Pages: add a repository variable PLAYER_NAME (Settings > Secrets and variables > Actions > Variables)
   Leave it unset for generic wording ("Happy birthday!"). */
export const PLAYER_NAME = (import.meta.env.VITE_PLAYER_NAME || "").trim();
export const greet = (withName, without) => (PLAYER_NAME ? withName.replace("{name}", PLAYER_NAME) : without);

/* Secret links (add after the app address):
   #lab-q7x2    test mode: simulate scans without touching the player's progress
   #print-k3m9  printable QR cards for every code */
export const TEST_CODE = "lab-q7x2";
export const PRINT_CODE = "print-k3m9";

/* Change this to restart progress on every phone (e.g. after a dress rehearsal). */
export const STORAGE_KEY = "qr-puzzle-hunt-v1";
