// //Reflection:
// For my data portrait, I wanted to follow the visual style of traditional Chinese landscape painting because you can often find small daily elements looking at it closely.I used the mountain scenery to represent my daily habits over seven days.My daily step count is represented by the height of the mountains, which viewers can read by moving their mouse over different sections of the landscape to reveal the exact number of steps.
// The trees on the mountains are arranged in columns of small dots, representing the number of minutes I spent using my camera each day.I chose this habit because I enjoy taking photographs of things I find interesting every day.The colours of the trees are determined by data points from my phone 's Health app: my shortest walking step distance, my longest walking step distance, and the average decibel level I listened to through my AirPods. I used the map function to scale these values into different shades of green.
// Finally, I added red squares inspired by the signature chops often found on traditional Chinese paintings.These represent whether I visited Trader Joe 's on a particular day. Viewers can click on the canvas to randomise their sizes, reflecting how I buy different things each time.
// my sketch loadImage("IMG_7307.jpg") loadImage("Chinese mountain painting.jpeg")
// How to Read the Data Portrait
// The height of each mountain represents my daily step count.Move the mouse over a mountain to see the exact number of steps
// for that day.Each column of small dots represents my camera usage in minutes.The shades of green are determined by my shortest and longest walking step distances and the average decibel level of my AirPods.The red squares represent
// if I had went to Trader Joe's that day.
// Design Process
// I began by collecting seven days of personal data, including my daily steps, camera usage, walking step distances, average listening volume, and visits to Trader Joe 's. I then considered how to translate these different types of information into visual elements inspired by traditional Chinese landscape painting.
// I used the map

// function to scale my step counts to fit the canvas, since the original values were too large to use directly as pixel coordinates.I used
// for loops to generate repeated columns of dots representing camera usage and to draw the red squares
// for my shopping visits.I also added mouse interaction so viewers can discover the exact step counts and click to generate new square sizes.Throughout the process, I tried to simplify the visual elements
// while keeping the connection to my artistic interests.

// What did I learn about myself through self - tracking ?
// This process encouraged me to pay closer attention to my daily routines.Collecting these different measurements also made me consider aspects of my life, such as listening volume, that I might not normally pay much attention to but are an important aspect of hearing health.
// What was gained or lost through data visualisation ?
// I found it interesting to transform personal data into an artistic interpretation rather than simply presenting it as a spreadsheet.The visualisation allowed me to combine data with traditional Chinese painting, creating a landscape related to my daily life. However, some information became less immediately accessible because viewers need to understand the visual system before they can interpret the data.