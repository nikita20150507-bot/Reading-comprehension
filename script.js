window.addEventListener("DOMContentLoaded", function () {
  // ---------- DATA: ALL LEVELS ----------

  const LEVELS = {
    1: {
      name: "Level 1 – Beginner",
      code: "Beginner",
      texts: [
        {
          id: 1,
          emoji: "🐱",
          title: "Tom’s New Cat",
          paragraphs: [
            "Tom has a new cat.",
            "The cat is small and white.",
            "Tom loves his new pet."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "Tom has a new dog.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "yesno",
              prompt: "The cat is small.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "mcq",
              prompt: "What animal does Tom have?",
              options: ["a rabbit", "a cat", "a bird"],
              answer: "a cat"
            },
            {
              type: "mcq",
              prompt: "What color is the cat?",
              options: ["white", "black", "brown"],
              answer: "white"
            },
            {
              type: "open",
              prompt: "What animal is Tom’s pet? (one word)",
              answer: "cat"
            }
          ]
        },
        {
          id: 2,
          emoji: "⚽",
          title: "My Red Ball",
          paragraphs: [
            "I have a ball.",
            "The ball is red and big.",
            "I play with my ball in the park."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "The ball is red.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "I play with my ball in the park.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "mcq",
              prompt: "What do I have?",
              options: ["a doll", "a ball", "a car"],
              answer: "a ball"
            },
            {
              type: "mcq",
              prompt: "Where do I play with my ball?",
              options: ["in the park", "at school", "at home"],
              answer: "in the park"
            },
            {
              type: "open",
              prompt: "What color is the ball? (one word)",
              answer: "red"
            }
          ]
        },
        {
          id: 3,
          emoji: "☀️",
          title: "Sunny Day",
          paragraphs: [
            "Today is sunny.",
            "I wear my yellow T-shirt.",
            "I go outside to play."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "Today is rainy.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "yesno",
              prompt: "I wear a yellow T-shirt.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "mcq",
              prompt: "What is the weather like today?",
              options: ["sunny", "snowy", "windy"],
              answer: "sunny"
            },
            {
              type: "mcq",
              prompt: "Where do I go to play?",
              options: ["outside", "to bed", "to school"],
              answer: "outside"
            },
            {
              type: "open",
              prompt: "What color is my T-shirt? (one word)",
              answer: "yellow"
            }
          ]
        },
        {
          id: 4,
          emoji: "🎂",
          title: "The Birthday Cake",
          paragraphs: [
            "It is my birthday.",
            "Mom brings a big cake.",
            "There are five candles on the cake."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "It is my birthday.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "There are three candles on the cake.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "Who brings the cake?",
              options: ["Mom", "Dad", "Grandma"],
              answer: "Mom"
            },
            {
              type: "mcq",
              prompt: "What is big?",
              options: ["the plate", "the cake", "the spoon"],
              answer: "the cake"
            },
            {
              type: "open",
              prompt: "What are on the cake? (one word)",
              answer: "candles"
            }
          ]
        },
        {
          id: 5,
          emoji: "🌳",
          title: "At the Park",
          paragraphs: [
            "I go to the park with my dad.",
            "We sit on a bench.",
            "We look at the trees and birds."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "I go to the park with my dad.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "We look at cars.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "Where do we sit?",
              options: ["on a bench", "on the grass", "on a bike"],
              answer: "on a bench"
            },
            {
              type: "mcq",
              prompt: "What do we look at?",
              options: ["trees and birds", "dogs and cats", "the TV"],
              answer: "trees and birds"
            },
            {
              type: "open",
              prompt: "Who goes with me to the park? (one word)",
              answer: "dad"
            }
          ]
        },
        {
          id: 6,
          emoji: "🎒",
          title: "My School Bag",
          paragraphs: [
            "This is my school bag.",
            "There is a book and a pencil inside.",
            "The bag is blue."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "There is a book in the bag.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "The bag is green.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "What is inside the bag?",
              options: ["a book and a pencil", "a ball and a doll", "a cake and a spoon"],
              answer: "a book and a pencil"
            },
            {
              type: "mcq",
              prompt: "What color is the bag?",
              options: ["red", "blue", "yellow"],
              answer: "blue"
            },
            {
              type: "open",
              prompt: "What is inside with the book? (one word)",
              answer: "pencil"
            }
          ]
        },
        {
          id: 7,
          emoji: "🧸",
          title: "The Lost Teddy",
          paragraphs: [
            "Lena has a teddy bear.",
            "She cannot find it.",
            "She looks under the bed and finds her teddy."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "Lena has a teddy bear.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "She finds the teddy in the fridge.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "Where does Lena find the teddy?",
              options: ["on the table", "under the bed", "in the car"],
              answer: "under the bed"
            },
            {
              type: "mcq",
              prompt: "What is the teddy?",
              options: ["a toy", "a cake", "a book"],
              answer: "a toy"
            },
            {
              type: "open",
              prompt: "Who has the teddy? (one word)",
              answer: "Lena"
            }
          ]
        },
        {
          id: 8,
          emoji: "🍦",
          title: "Ice Cream Time",
          paragraphs: [
            "I go to the shop with my mom.",
            "We buy ice cream.",
            "My ice cream is chocolate."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "I go to the shop with my mom.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "We buy pizza.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "What do we buy?",
              options: ["ice cream", "bread", "milk"],
              answer: "ice cream"
            },
            {
              type: "mcq",
              prompt: "What flavor is my ice cream?",
              options: ["vanilla", "chocolate", "strawberry"],
              answer: "chocolate"
            },
            {
              type: "open",
              prompt: "Who goes with me to the shop? (one word)",
              answer: "mom"
            }
          ]
        },
        {
          id: 9,
          emoji: "🧺",
          title: "Family Picnic",
          paragraphs: [
            "My family has a picnic.",
            "We sit on the grass and eat sandwiches.",
            "We are happy."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "My family has a picnic.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "We eat soup at the picnic.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "Where do we sit?",
              options: ["on the grass", "on the sofa", "in the car"],
              answer: "on the grass"
            },
            {
              type: "mcq",
              prompt: "What do we eat?",
              options: ["sandwiches", "cake", "pasta"],
              answer: "sandwiches"
            },
            {
              type: "open",
              prompt: "How do we feel? (one word)",
              answer: "happy"
            }
          ]
        },
        {
          id: 10,
          emoji: "📖",
          title: "Bedtime Story",
          paragraphs: [
            "It is night.",
            "Dad reads me a story in bed.",
            "I feel sleepy and close my eyes."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "It is night.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "Mom reads me a story.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "Who reads the story?",
              options: ["Dad", "my friend", "my teacher"],
              answer: "Dad"
            },
            {
              type: "mcq",
              prompt: "How do I feel?",
              options: ["hungry", "sleepy", "angry"],
              answer: "sleepy"
            },
            {
              type: "open",
              prompt: "Where am I? (one word)",
              answer: "bed"
            }
          ]
        },
        {
          id: 11,
          emoji: "🐒",
          title: "At the Zoo",
          paragraphs: [
            "We go to the zoo.",
            "I see monkeys and lions.",
            "The monkeys jump and play."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We go to the zoo.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "I see elephants and tigers.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "What animals do I see?",
              options: ["monkeys and lions", "cats and dogs", "fish and birds"],
              answer: "monkeys and lions"
            },
            {
              type: "mcq",
              prompt: "What do the monkeys do?",
              options: ["sleep", "jump and play", "eat pizza"],
              answer: "jump and play"
            },
            {
              type: "open",
              prompt: "Where do we go? (one word)",
              answer: "zoo"
            }
          ]
        },
        {
          id: 12,
          emoji: "❄️",
          title: "Snow Day",
          paragraphs: [
            "It is snowing outside.",
            "I put on my hat and gloves.",
            "I make a small snowman."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "It is snowing outside.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "I make a cake.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "What do I put on?",
              options: ["hat and gloves", "shorts and sandals", "dress and crown"],
              answer: "hat and gloves"
            },
            {
              type: "mcq",
              prompt: "What do I make?",
              options: ["a snowman", "a robot", "a car"],
              answer: "a snowman"
            },
            {
              type: "open",
              prompt: "What is the weather? (one word)",
              answer: "snowing"
            }
          ]
        },
        {
          id: 13,
          emoji: "🐹",
          title: "The Class Pet",
          paragraphs: [
            "We have a class pet.",
            "It is a small hamster.",
            "We give it water and food."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "The class pet is a hamster.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "We give it water and food.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "mcq",
              prompt: "What is the class pet?",
              options: ["a dog", "a hamster", "a fish"],
              answer: "a hamster"
            },
            {
              type: "mcq",
              prompt: "What do we give the hamster?",
              options: ["water and food", "books", "toys"],
              answer: "water and food"
            },
            {
              type: "open",
              prompt: "What animal is the pet? (one word)",
              answer: "hamster"
            }
          ]
        },
        {
          id: 14,
          emoji: "🏊‍♀️",
          title: "Swimming Pool",
          paragraphs: [
            "On Saturday we go to the swimming pool.",
            "I wear my blue swimsuit.",
            "I splash and play in the water."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We go to the swimming pool on Saturday.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "I wear a red swimsuit.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "What color is my swimsuit?",
              options: ["blue", "green", "yellow"],
              answer: "blue"
            },
            {
              type: "mcq",
              prompt: "What do I do in the water?",
              options: ["sleep", "splash and play", "read"],
              answer: "splash and play"
            },
            {
              type: "open",
              prompt: "What day do we go? (one word)",
              answer: "Saturday"
            }
          ]
        },
        {
          id: 15,
          emoji: "😬",
          title: "Visit to the Dentist",
          paragraphs: [
            "I go to the dentist.",
            "I sit on a big chair.",
            "The dentist checks my teeth."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "I go to the dentist.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "I sit on a small bike.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "Who checks my teeth?",
              options: ["the teacher", "the dentist", "the doctor for animals"],
              answer: "the dentist"
            },
            {
              type: "mcq",
              prompt: "What does the dentist check?",
              options: ["my eyes", "my teeth", "my ears"],
              answer: "my teeth"
            },
            {
              type: "open",
              prompt: "Where do I sit? (one word)",
              answer: "chair"
            }
          ]
        },
        {
          id: 16,
          emoji: "🛝",
          title: "On the Playground",
          paragraphs: [
            "I go to the playground.",
            "I slide down the slide.",
            "I laugh with my friend."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "I go to the playground.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "I sleep on the slide.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "What do I do on the slide?",
              options: ["draw", "slide down", "eat"],
              answer: "slide down"
            },
            {
              type: "mcq",
              prompt: "Who do I laugh with?",
              options: ["my friend", "my teacher", "my sister"],
              answer: "my friend"
            },
            {
              type: "open",
              prompt: "Where do I go? (one word)",
              answer: "playground"
            }
          ]
        },
        {
          id: 17,
          emoji: "🛒",
          title: "At the Supermarket",
          paragraphs: [
            "Mom and I go to the supermarket.",
            "We push a big cart.",
            "We buy milk and bread."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We go to the supermarket.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "We buy a car.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "What do we push?",
              options: ["a bike", "a cart", "a bed"],
              answer: "a cart"
            },
            {
              type: "mcq",
              prompt: "What do we buy?",
              options: ["milk and bread", "cake and toys", "books and pencils"],
              answer: "milk and bread"
            },
            {
              type: "open",
              prompt: "Who goes with me? (one word)",
              answer: "Mom"
            }
          ]
        },
        {
          id: 18,
          emoji: "👶",
          title: "Baby Brother",
          paragraphs: [
            "I have a baby brother.",
            "He is small and cute.",
            "I help Mom change his diaper."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "I have a baby brother.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "He is big and scary.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "How is my baby brother?",
              options: ["small and cute", "tall and old", "angry and loud"],
              answer: "small and cute"
            },
            {
              type: "mcq",
              prompt: "Who do I help?",
              options: ["Mom", "Dad", "Grandma"],
              answer: "Mom"
            },
            {
              type: "open",
              prompt: "What is he? (one word)",
              answer: "baby"
            }
          ]
        },
        {
          id: 19,
          emoji: "⚽",
          title: "Soccer Game",
          paragraphs: [
            "My friends and I play soccer.",
            "I kick the ball into the goal.",
            "We all shout 'Yay!'"
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We play soccer.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "I throw the ball into the goal.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "What do I do with the ball?",
              options: ["kick it", "eat it", "draw it"],
              answer: "kick it"
            },
            {
              type: "mcq",
              prompt: "What do we shout?",
              options: ["'Bye!'", "'Yay!'", "'No!'"],
              answer: "'Yay!'"
            },
            {
              type: "open",
              prompt: "What do we play? (one word)",
              answer: "soccer"
            }
          ]
        },
        {
          id: 20,
          emoji: "🎩",
          title: "Magic Show",
          paragraphs: [
            "We go to a magic show.",
            "The magician takes a rabbit from a hat.",
            "I clap my hands."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We go to a magic show.",
              options: ["Yes", "No"],
              answer: "Yes"
            },
            {
              type: "yesno",
              prompt: "The magician takes a rabbit from a box.",
              options: ["Yes", "No"],
              answer: "No"
            },
            {
              type: "mcq",
              prompt: "What does the magician take from the hat?",
              options: ["a rabbit", "a cat", "a bird"],
              answer: "a rabbit"
            },
            {
              type: "mcq",
              prompt: "What do I do?",
              options: ["sleep", "cry", "clap my hands"],
              answer: "clap my hands"
            },
            {
              type: "open",
              prompt: "What animal comes from the hat? (one word)",
              answer: "rabbit"
            }
          ]
        }
      ]
    },

    2: {
      name: "Level 2 – Elementary",
      code: "Elementary",
      texts: [
        {
          id: 1,
          emoji: "⏰",
          title: "The Morning Routine",
          paragraphs: [
            "Every morning I wake up at 7.",
            "I brush my teeth and wash my face.",
            "Then I eat breakfast with my family.",
            "After that, I walk to school."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "I wake up at 7.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "I drive to school.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do I do after brushing my teeth?",
              options: ["eat breakfast", "play games", "go to sleep"],
              answer: "eat breakfast"
            },
            {
              type: "mcq",
              prompt: "Who do I eat breakfast with?",
              options: ["my family", "my teacher", "my friend"],
              answer: "my family"
            },
            {
              type: "open",
              prompt: "What do I do to get clean? (one word)",
              answer: "wash"
            }
          ]
        },
        {
          id: 2,
          emoji: "🚌",
          title: "The School Trip",
          paragraphs: [
            "Our class goes on a trip to the museum.",
            "We see old cars and big dinosaur bones.",
            "My favorite part is the science show.",
            "We eat lunch outside."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We go to a museum.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "My favorite part is the dinosaur.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do we see at the museum?",
              options: ["old cars", "spaceships", "castles"],
              answer: "old cars"
            },
            {
              type: "mcq",
              prompt: "Where do we eat lunch?",
              options: ["outside", "in the bus", "at home"],
              answer: "outside"
            },
            {
              type: "open",
              prompt: "What show do I like? (one word)",
              answer: "science"
            }
          ]
        },
        {
          id: 3,
          emoji: "🧒",
          title: "The New Student",
          paragraphs: [
            "A new boy joins our class today.",
            "His name is Leo, and he is from Canada.",
            "He is shy but very friendly.",
            "I show him around the school."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "Leo is from Canada.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "Leo is not friendly.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What is Leo like?",
              options: ["shy", "loud", "lazy"],
              answer: "shy"
            },
            {
              type: "mcq",
              prompt: "What do I show him?",
              options: ["the school", "the supermarket", "the bus stop"],
              answer: "the school"
            },
            {
              type: "open",
              prompt: "What is the new boy’s name? (one word)",
              answer: "Leo"
            }
          ]
        },
        {
          id: 4,
          emoji: "🌧️",
          title: "Rainy Day Fun",
          paragraphs: [
            "It is raining all day, so we stay inside.",
            "My sister and I build a big pillow fort.",
            "We read books and play games in it.",
            "It feels cozy and warm."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "It is raining.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "We go outside to play.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do we build?",
              options: ["a pillow fort", "a robot", "a snowman"],
              answer: "a pillow fort"
            },
            {
              type: "mcq",
              prompt: "How does the fort feel?",
              options: ["cold", "cozy", "scary"],
              answer: "cozy"
            },
            {
              type: "open",
              prompt: "What do we read? (one word)",
              answer: "books"
            }
          ]
        },
        {
          id: 5,
          emoji: "📱",
          title: "The Lost Phone",
          paragraphs: [
            "Mia can’t find her phone.",
            "She looks in her bag and under the sofa.",
            "Finally, she finds it on her desk.",
            "She feels relieved."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "Mia finds her phone quickly.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "yesno",
              prompt: "The phone is on her desk.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "mcq",
              prompt: "Where does Mia NOT look?",
              options: ["in her bag", "under the sofa", "in the fridge"],
              answer: "in the fridge"
            },
            {
              type: "mcq",
              prompt: "How does she feel in the end?",
              options: ["relieved", "angry", "tired"],
              answer: "relieved"
            },
            {
              type: "open",
              prompt: "What is she looking for? (one word)",
              answer: "phone"
            }
          ]
        },
        {
          id: 6,
          emoji: "🥕",
          title: "Saturday Market",
          paragraphs: [
            "Every Saturday, my family goes to the market.",
            "We buy fresh fruit and vegetables.",
            "I always get a small orange juice.",
            "The place is loud but exciting."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We go to the market on Saturday.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "I get a chocolate bar.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do we buy?",
              options: ["fruit", "toys", "clothes"],
              answer: "fruit"
            },
            {
              type: "mcq",
              prompt: "What do I drink?",
              options: ["orange juice", "milk", "lemonade"],
              answer: "orange juice"
            },
            {
              type: "open",
              prompt: "How is the market? (one word)",
              answer: "loud"
            }
          ]
        },
        {
          id: 7,
          emoji: "🎨",
          title: "The Art Lesson",
          paragraphs: [
            "In art class, we paint animals today.",
            "I paint a big green turtle.",
            "My friend paints a colorful bird.",
            "Our teacher hangs our pictures on the wall."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We paint animals.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "I paint a horse.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do I paint?",
              options: ["a turtle", "a tiger", "a frog"],
              answer: "a turtle"
            },
            {
              type: "mcq",
              prompt: "Where does the teacher put our pictures?",
              options: ["on the wall", "on the floor", "in a box"],
              answer: "on the wall"
            },
            {
              type: "open",
              prompt: "What color is my turtle? (one word)",
              answer: "green"
            }
          ]
        },
        {
          id: 8,
          emoji: "🎬",
          title: "Movie Night",
          paragraphs: [
            "On Friday evening, we watch a movie together.",
            "We make popcorn and turn off the lights.",
            "The movie is funny, and we laugh a lot.",
            "It is a perfect family night."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We watch a movie on Friday.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "The movie is scary.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do we make?",
              options: ["popcorn", "pizza", "soup"],
              answer: "popcorn"
            },
            {
              type: "mcq",
              prompt: "How is the movie?",
              options: ["funny", "boring", "sad"],
              answer: "funny"
            },
            {
              type: "open",
              prompt: "What do we turn off? (one word)",
              answer: "lights"
            }
          ]
        },
        {
          id: 9,
          emoji: "🧹",
          title: "The Big Clean-Up",
          paragraphs: [
            "Our class cleans the playground today.",
            "We pick up trash and sweep the floor.",
            "Everyone works together.",
            "The playground looks great in the end."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We clean the playground.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "We make the playground dirty.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do we pick up?",
              options: ["trash", "toys", "books"],
              answer: "trash"
            },
            {
              type: "mcq",
              prompt: "How does the playground look after?",
              options: ["messy", "great", "dark"],
              answer: "great"
            },
            {
              type: "open",
              prompt: "Who works together? (one word)",
              answer: "everyone"
            }
          ]
        },
        {
          id: 10,
          emoji: "🛹",
          title: "The Broken Skateboard",
          paragraphs: [
            "Jake loves riding his skateboard.",
            "One day, the wheel breaks.",
            "He feels sad because he can’t ride it.",
            "His dad fixes the wheel for him."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "Jake loves skateboarding.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "Jake fixes the wheel himself.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What breaks?",
              options: ["the wheel", "the handle", "the helmet"],
              answer: "the wheel"
            },
            {
              type: "mcq",
              prompt: "Who fixes the skateboard?",
              options: ["Mom", "Dad", "Jake"],
              answer: "Dad"
            },
            {
              type: "open",
              prompt: "How does Jake feel when the wheel breaks? (one word)",
              answer: "sad"
            }
          ]
        },
        {
          id: 11,
          emoji: "🍪",
          title: "Baking Cookies",
          paragraphs: [
            "My grandma and I bake cookies.",
            "We mix flour, sugar, and chocolate chips.",
            "The kitchen smells amazing.",
            "We eat the cookies while they’re still warm."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We bake cookies.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "The kitchen smells bad.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "Who bakes with me?",
              options: ["Grandma", "Mom", "Sister"],
              answer: "Grandma"
            },
            {
              type: "mcq",
              prompt: "What do we mix?",
              options: ["flour and sugar", "salt and water", "rice and milk"],
              answer: "flour and sugar"
            },
            {
              type: "open",
              prompt: "What do we bake? (one word)",
              answer: "cookies"
            }
          ]
        },
        {
          id: 12,
          emoji: "📚",
          title: "The Missing Homework",
          paragraphs: [
            "Sam can’t find his homework.",
            "He checks his desk and his backpack.",
            "At last, he discovers it in his locker.",
            "He is happy he didn’t lose it."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "Sam finds his homework in the backpack.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "yesno",
              prompt: "Sam is happy in the end.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "mcq",
              prompt: "Where does Sam NOT check?",
              options: ["desk", "locker", "kitchen"],
              answer: "kitchen"
            },
            {
              type: "mcq",
              prompt: "What does he look for?",
              options: ["homework", "money", "keys"],
              answer: "homework"
            },
            {
              type: "open",
              prompt: "Where does he find it? (one word)",
              answer: "locker"
            }
          ]
        },
        {
          id: 13,
          emoji: "🏖️",
          title: "Afternoon at the Beach",
          paragraphs: [
            "We spend the afternoon at the beach.",
            "I swim in the water and build a sandcastle.",
            "My mom reads a book on a towel.",
            "The sun is warm and the sky is clear."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "I build a sandcastle.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "My mom swims with me.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What does my mom do?",
              options: ["reads", "cooks", "sleeps"],
              answer: "reads"
            },
            {
              type: "mcq",
              prompt: "How is the sky?",
              options: ["clear", "dark", "snowy"],
              answer: "clear"
            },
            {
              type: "open",
              prompt: "What do I swim in? (one word)",
              answer: "water"
            }
          ]
        },
        {
          id: 14,
          emoji: "🚲",
          title: "The New Bike",
          paragraphs: [
            "I get a new bike for my birthday.",
            "It is bright blue with a silver bell.",
            "I ride it around the neighborhood.",
            "My friends think it is very cool."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "My bike is bright blue.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "I get the bike for Christmas.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What color is the bell?",
              options: ["silver", "gold", "black"],
              answer: "silver"
            },
            {
              type: "mcq",
              prompt: "Who thinks the bike is cool?",
              options: ["my friends", "my teacher", "my grandma"],
              answer: "my friends"
            },
            {
              type: "open",
              prompt: "What do I ride? (one word)",
              answer: "bike"
            }
          ]
        },
        {
          id: 15,
          emoji: "🌱",
          title: "The Class Garden",
          paragraphs: [
            "Our class plants a garden behind the school.",
            "We water the plants every morning.",
            "Soon, little green leaves appear.",
            "We feel proud of our work."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We plant a garden.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "The leaves are blue.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "When do we water the plants?",
              options: ["every morning", "at night", "never"],
              answer: "every morning"
            },
            {
              type: "mcq",
              prompt: "How do we feel about our garden?",
              options: ["proud", "bored", "angry"],
              answer: "proud"
            },
            {
              type: "open",
              prompt: "What appears? (one word)",
              answer: "leaves"
            }
          ]
        },
        {
          id: 16,
          emoji: "🌲",
          title: "Forest Walk",
          paragraphs: [
            "My family takes a walk in the forest.",
            "We hear birds singing.",
            "I pick up pretty leaves from the ground.",
            "The air smells fresh and clean."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We walk in the forest.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "We hear dogs barking.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do I pick up?",
              options: ["leaves", "stones", "shells"],
              answer: "leaves"
            },
            {
              type: "mcq",
              prompt: "How does the air smell?",
              options: ["fresh", "dirty", "sweet"],
              answer: "fresh"
            },
            {
              type: "open",
              prompt: "What animals do we hear? (one word)",
              answer: "birds"
            }
          ]
        },
        {
          id: 17,
          emoji: "🎵",
          title: "The Music Lesson",
          paragraphs: [
            "In music class, we learn a new song.",
            "I play the drums while my friend plays the guitar.",
            "The song is fast and fun.",
            "We perform it for our class."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We learn a new song.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "I play the guitar.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What instrument do I play?",
              options: ["drums", "piano", "violin"],
              answer: "drums"
            },
            {
              type: "mcq",
              prompt: "How is the song?",
              options: ["fast", "slow", "sad"],
              answer: "fast"
            },
            {
              type: "open",
              prompt: "What do we perform? (one word)",
              answer: "song"
            }
          ]
        },
        {
          id: 18,
          emoji: "🎁",
          title: "The Birthday Surprise",
          paragraphs: [
            "It is my best friend’s birthday.",
            "We hide in the living room and turn off the lights.",
            "When she walks in, we shout 'Surprise!'",
            "She smiles and hugs everyone."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "It is my friend’s birthday.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "We turn on the lights.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do we shout?",
              options: ["Surprise!", "Hello!", "Run!"],
              answer: "Surprise!"
            },
            {
              type: "mcq",
              prompt: "What does my friend do?",
              options: ["hugs us", "runs away", "cries"],
              answer: "hugs us"
            },
            {
              type: "open",
              prompt: "Where do we hide? (two words)",
              answer: "living room"
            }
          ]
        },
        {
          id: 19,
          emoji: "⛺",
          title: "The Camping Trip",
          paragraphs: [
            "My family goes camping in the mountains.",
            "We sleep in a tent at night.",
            "In the morning, we make hot chocolate.",
            "I love looking at the stars."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "We go camping.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "We sleep in a hotel.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do we drink in the morning?",
              options: ["hot chocolate", "orange juice", "water"],
              answer: "hot chocolate"
            },
            {
              type: "mcq",
              prompt: "What do I like looking at?",
              options: ["stars", "cars", "birds"],
              answer: "stars"
            },
            {
              type: "open",
              prompt: "Where do we sleep? (one word)",
              answer: "tent"
            }
          ]
        },
        {
          id: 20,
          emoji: "🏁",
          title: "The Big Race",
          paragraphs: [
            "Our school has a running race today.",
            "I run as fast as I can.",
            "My friend runs next to me.",
            "I finish second, and I am proud."
          ],
          questions: [
            {
              type: "yesno",
              prompt: "Our school has a race.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "yesno",
              prompt: "I finish first.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "Who runs next to me?",
              options: ["my friend", "my teacher", "my sister"],
              answer: "my friend"
            },
            {
              type: "mcq",
              prompt: "How do I feel after finishing?",
              options: ["proud", "angry", "sick"],
              answer: "proud"
            },
            {
              type: "open",
              prompt: "What place do I finish? (one word)",
              answer: "second"
            }
          ]
        }
      ]
    },

    3: {
      name: "Level 3 – B1",
      code: "B1",
      texts: [
        {
          id: 1,
          emoji: "🚌",
          title: "The Late Bus",
          paragraphs: [
            "Every morning, Daniel takes the bus to school. But today, the bus is ten minutes late. He waits at the bus stop, watching the cars pass by and checking the time on his phone. He begins to worry he will miss his first class.",
            "When the bus finally arrives, Daniel quickly gets on. The driver apologizes and explains that there was a small accident on the road. Daniel relaxes and feels better knowing it wasn’t his fault."
          ],
          questions: [
            {
              type: "truefalse",
              prompt: "The bus is late today.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "truefalse",
              prompt: "Daniel walks to school.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "Why is Daniel worried?",
              options: ["He forgot his homework", "He might miss class", "He lost his phone"],
              answer: "He might miss class"
            },
            {
              type: "mcq",
              prompt: "What happened on the road?",
              options: ["a parade", "an accident", "construction"],
              answer: "an accident"
            },
            {
              type: "mcq",
              prompt: "What does the driver do?",
              options: ["apologizes", "shouts", "ignores Daniel"],
              answer: "apologizes"
            },
            {
              type: "open",
              prompt: "What does Daniel check? (one word)",
              answer: "time"
            },
            {
              type: "open",
              prompt: "Who explains the delay? (one word)",
              answer: "driver"
            }
          ]
        },
        {
          id: 2,
          emoji: "🎭",
          title: "The School Play",
          paragraphs: [
            "The school play is only one week away, and everyone is practicing hard. Mia has the main role, and she spends every afternoon reading her lines. Sometimes she gets nervous, but her friends always support her.",
            "On the day of the performance, Mia feels ready. When she steps on stage, the lights shine brightly, and she speaks loudly and clearly. The audience claps at the end, and Mia feels proud."
          ],
          questions: [
            {
              type: "truefalse",
              prompt: "The school play is next month.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "truefalse",
              prompt: "Mia has the main role.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "mcq",
              prompt: "What does Mia practice?",
              options: ["singing", "dancing", "her lines"],
              answer: "her lines"
            },
            {
              type: "mcq",
              prompt: "How does Mia feel sometimes?",
              options: ["nervous", "angry", "bored"],
              answer: "nervous"
            },
            {
              type: "mcq",
              prompt: "What happens at the end of the play?",
              options: ["Mia forgets her lines", "The audience claps", "The lights go out"],
              answer: "The audience claps"
            },
            {
              type: "open",
              prompt: "How does Mia speak? (one word)",
              answer: "clearly"
            },
            {
              type: "open",
              prompt: "Who supports Mia? (one word)",
              answer: "friends"
            }
          ]
        },
        {
          id: 3,
          emoji: "🎒",
          title: "The Missing Backpack",
          paragraphs: [
            "After school, Leo notices that his backpack is gone. He remembers placing it next to the classroom door, but now it isn’t there. He starts searching the hallway and asks his classmates if they’ve seen it.",
            "Finally, he checks the lost-and-found room. His backpack is sitting on a chair, exactly where the janitor placed it after cleaning the hallway. Leo is relieved that nothing is missing."
          ],
          questions: [
            {
              type: "truefalse",
              prompt: "Leo finds his backpack in the classroom.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "truefalse",
              prompt: "The janitor put the backpack in the lost-and-found room.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "mcq",
              prompt: "Where did Leo originally put his backpack?",
              options: ["next to the door", "on his desk", "in the cafeteria"],
              answer: "next to the door"
            },
            {
              type: "mcq",
              prompt: "Who does Leo ask for help?",
              options: ["classmates", "teachers", "neighbors"],
              answer: "classmates"
            },
            {
              type: "mcq",
              prompt: "How does Leo feel at the end?",
              options: ["relieved", "angry", "confused"],
              answer: "relieved"
            },
            {
              type: "open",
              prompt: "Where is the backpack found? (two words)",
              answer: "lost-and-found"
            },
            {
              type: "open",
              prompt: "Who moved the backpack? (one word)",
              answer: "janitor"
            }
          ]
        },
        {
          id: 4,
          emoji: "🍨",
          title: "The Ice Cream Shop",
          paragraphs: [
            "Every summer, Emma and her brother visit a small ice cream shop near the beach. The shop sells many flavors, but Emma always chooses mint chocolate chip. Her brother tries a different flavor each time.",
            "Today, Emma notices a long line outside the shop. When it’s finally their turn, the shop owner smiles and gives them an extra scoop for waiting so long."
          ],
          questions: [
            {
              type: "truefalse",
              prompt: "Emma always picks the same flavor.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "truefalse",
              prompt: "Her brother never changes flavors.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "Where is the ice cream shop?",
              options: ["near the beach", "next to the school", "inside the mall"],
              answer: "near the beach"
            },
            {
              type: "mcq",
              prompt: "What does Emma get today?",
              options: ["free ice cream", "an extra scoop", "a new cone"],
              answer: "an extra scoop"
            },
            {
              type: "mcq",
              prompt: "Why is there a long line?",
              options: ["it is busy", "the shop is closed", "no workers"],
              answer: "it is busy"
            },
            {
              type: "open",
              prompt: "What flavor does Emma choose? (one word)",
              answer: "mint"
            },
            {
              type: "open",
              prompt: "Who gives them the extra scoop? (one word)",
              answer: "owner"
            }
          ]
        },
        {
          id: 5,
          emoji: "🥾",
          title: "The Family Hike",
          paragraphs: [
            "On Sunday, Ava’s family decides to go hiking. They choose a trail that leads to a beautiful waterfall. The weather is warm, so they bring water bottles and sunscreen.",
            "After an hour of walking, they finally hear the sound of rushing water. The waterfall is even bigger than they expected. Ava takes pictures, and her parents enjoy the view."
          ],
          questions: [
            {
              type: "truefalse",
              prompt: "The family goes hiking on Sunday.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "truefalse",
              prompt: "They forget to bring water.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "Where does the trail lead?",
              options: ["a waterfall", "a lake", "a mountain top"],
              answer: "a waterfall"
            },
            {
              type: "mcq",
              prompt: "What does Ava do?",
              options: ["takes pictures", "swims", "reads"],
              answer: "takes pictures"
            },
            {
              type: "mcq",
              prompt: "How long do they walk?",
              options: ["10 minutes", "one hour", "three hours"],
              answer: "one hour"
            },
            {
              type: "open",
              prompt: "What do they bring because it is warm? (one word)",
              answer: "water"
            },
            {
              type: "open",
              prompt: "What sound do they hear? (one word)",
              answer: "water"
            }
          ]
        },
        {
          id: 6,
          emoji: "🏘️",
          title: "The Friendly Neighbor",
          paragraphs: [
            "Liam recently moved into a new neighborhood. One morning, he sees his neighbor, Mrs. Garcia, struggling to carry three heavy grocery bags. Liam quickly runs over and helps her bring them inside.",
            "Mrs. Garcia thanks him with a warm smile and tells him stories about the neighborhood. Liam feels happy to have such friendly neighbors."
          ],
          questions: [
            {
              type: "truefalse",
              prompt: "Liam helps his neighbor.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "truefalse",
              prompt: "Mrs. Garcia is angry at him.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What is Mrs. Garcia carrying?",
              options: ["books", "grocery bags", "boxes"],
              answer: "grocery bags"
            },
            {
              type: "mcq",
              prompt: "How does Mrs. Garcia thank Liam?",
              options: ["with a smile", "with money", "with cookies"],
              answer: "with a smile"
            },
            {
              type: "mcq",
              prompt: "How does Liam feel at the end?",
              options: ["lonely", "happy", "bored"],
              answer: "happy"
            },
            {
              type: "open",
              prompt: "Who is new to the neighborhood? (one word)",
              answer: "Liam"
            },
            {
              type: "open",
              prompt: "Who tells stories? (two words)",
              answer: "Mrs. Garcia"
            }
          ]
        },
        {
          id: 7,
          emoji: "🔬",
          title: "The Science Project",
          paragraphs: [
            "Nora and her partner, Ethan, are working on a science project about volcanoes. They build a small model using clay and paint it to look realistic. Then they add baking soda and vinegar to make it erupt during their presentation.",
            "When the volcano erupts in class, everyone cheers. Their teacher congratulates them for their hard work and creativity."
          ],
          questions: [
            {
              type: "truefalse",
              prompt: "The project is about volcanoes.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "truefalse",
              prompt: "Their model does not erupt.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What do they use to make the eruption?",
              options: ["salt and water", "baking soda and vinegar", "oil and flour"],
              answer: "baking soda and vinegar"
            },
            {
              type: "mcq",
              prompt: "How does the class react?",
              options: ["they cheer", "they leave", "they laugh at them"],
              answer: "they cheer"
            },
            {
              type: "mcq",
              prompt: "What does the teacher do?",
              options: ["ignores them", "congratulates them", "gives homework"],
              answer: "congratulates them"
            },
            {
              type: "open",
              prompt: "What is Nora’s partner’s name? (one word)",
              answer: "Ethan"
            },
            {
              type: "open",
              prompt: "What do they build? (one word)",
              answer: "volcano"
            }
          ]
        },
        {
          id: 8,
          emoji: "⛈️",
          title: "The Stormy Night",
          paragraphs: [
            "One night, a big storm hits the town. The wind howls, and rain hits the windows loudly. Sofia feels scared, so she goes to her parents’ room. They tell her the storm will pass soon.",
            "They sit together and read a book until Sofia feels calmer. After a while, the storm becomes quieter, and Sofia finally falls asleep."
          ],
          questions: [
            {
              type: "truefalse",
              prompt: "Sofia feels scared during the storm.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "truefalse",
              prompt: "Sofia stays alone in her room.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "Where does Sofia go?",
              options: ["her friend’s house", "her parents’ room", "the living room"],
              answer: "her parents’ room"
            },
            {
              type: "mcq",
              prompt: "What do they do together?",
              options: ["read a book", "watch TV", "bake cookies"],
              answer: "read a book"
            },
            {
              type: "mcq",
              prompt: "What happens to the storm later?",
              options: ["it gets louder", "it becomes quieter", "it turns into snow"],
              answer: "it becomes quieter"
            },
            {
              type: "open",
              prompt: "What scares Sofia? (one word)",
              answer: "storm"
            },
            {
              type: "open",
              prompt: "Who comforts Sofia? (one word)",
              answer: "parents"
            }
          ]
        },
        {
          id: 9,
          emoji: "🐶",
          title: "The Stray Puppy",
          paragraphs: [
            "On her way home from school, Ruby sees a small puppy sitting alone near a tree. The puppy looks hungry and frightened. Ruby decides to bring it some water and food from her house.",
            "When she returns, the puppy wags its tail happily. Ruby’s parents help her call an animal shelter, and soon the puppy is taken somewhere safe."
          ],
          questions: [
            {
              type: "truefalse",
              prompt: "Ruby finds a cat.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "truefalse",
              prompt: "Ruby brings food for the puppy.",
              options: ["True", "False"],
              answer: "True"
            },
            {
              type: "mcq",
              prompt: "How does the puppy look at first?",
              options: ["excited", "frightened", "sleepy"],
              answer: "frightened"
            },
            {
              type: "mcq",
              prompt: "Who do Ruby’s parents call?",
              options: ["the police", "the animal shelter", "the vet"],
              answer: "the animal shelter"
            },
            {
              type: "mcq",
              prompt: "What does the puppy do when Ruby returns?",
              options: ["runs away", "wags its tail", "sleeps"],
              answer: "wags its tail"
            },
            {
              type: "open",
              prompt: "Where is the puppy sitting? (one word)",
              answer: "tree"
            },
            {
              type: "open",
              prompt: "What does Ruby bring? (one word)",
              answer: "food"
            }
          ]
        },
        {
          id: 10,
          emoji: "🪟",
          title: "The Broken Window",
          paragraphs: [
            "During a soccer game, Max accidentally kicks the ball too hard, and it flies into his neighbor’s window. The glass breaks, and Max feels terrible. He knows he must tell the neighbor the truth.",
            "Max knocks on the door and explains what happened. The neighbor is surprised but not angry. Max promises to help pay for the window, and the neighbor thanks him for being honest."
          ],
          questions: [
            {
              type: "truefalse",
              prompt: "Max breaks the window on purpose.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "truefalse",
              prompt: "The neighbor is angry.",
              options: ["True", "False"],
              answer: "False"
            },
            {
              type: "mcq",
              prompt: "What hits the window?",
              options: ["a stone", "a ball", "a toy"],
              answer: "a ball"
            },
            {
              type: "mcq",
              prompt: "How does Max feel?",
              options: ["terrible", "excited", "proud"],
              answer: "terrible"
            },
            {
              type: "mcq",
              prompt: "Why does the neighbor thank Max?",
              options: ["for fixing the door", "for telling the truth", "for cleaning the yard"],
              answer: "for telling the truth"
            },
            {
              type: "open",
              prompt: "What does Max promise to help pay for? (one word)",
              answer: "window"
            },
            {
              type: "open",
              prompt: "What sport is Max playing? (one word)",
              answer: "soccer"
            }
          ]
        }
      ]
    }
  };

  // ---------- STATE ----------
  const state = {
    screen: "menu",
    currentLevel: null,
    currentTextIndex: 0,
    currentQuestionIndex: 0
  };

  // ---------- DOM ELEMENTS ----------
  const screens = {
    menu: document.getElementById("screen-menu"),
    levels: document.getElementById("screen-levels"),
    reader: document.getElementById("screen-reader")
  };

  const backToMenuBtn = document.getElementById("backToMenuBtn");
  const playBtn = document.getElementById("playBtn");
  const levelCards = document.querySelectorAll(".level-card");

  const readerLevelLabel = document.getElementById("readerLevelLabel");
  const readerEmoji = document.getElementById("readerEmoji");
  const readerTitle = document.getElementById("readerTitle");
  const readerText = document.getElementById("readerText");
  const textIndexLabel = document.getElementById("textIndexLabel");
  const nextTextBtn = document.getElementById("nextTextBtn");
  const textListToggle = document.getElementById("textListToggle");
  const textListMenu = document.getElementById("textListMenu");

  const questionCounter = document.getElementById("questionCounter");
  const questionText = document.getElementById("questionText");
  const optionsContainer = document.getElementById("optionsContainer");
  const feedbackText = document.getElementById("feedbackText");
  const allDoneMessage = document.getElementById("allDoneMessage");

  // ---------- NAVIGATION ----------
  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
    state.screen = name;

    backToMenuBtn.style.display =
      name === "menu" ? "none" : "inline-flex";
  }

  backToMenuBtn.addEventListener("click", () => {
    showScreen("menu");
  });

  playBtn.addEventListener("click", () => {
    showScreen("levels");
  });

  levelCards.forEach((card) => {
    card.addEventListener("click", () => {
      const level = parseInt(card.getAttribute("data-level"), 10);
      startLevel(level);
    });
  });

  nextTextBtn.addEventListener("click", () => {
    goToNextText();
  });

  textListToggle.addEventListener("click", () => {
    textListMenu.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!textListToggle.contains(e.target) && !textListMenu.contains(e.target)) {
      textListMenu.classList.remove("open");
    }
  });

  // ---------- LEVEL / TEXT MANAGEMENT ----------
  function startLevel(level) {
    state.currentLevel = level;
    state.currentTextIndex = 0;
    state.currentQuestionIndex = 0;
    buildTextListMenu();
    renderReader();
    showScreen("reader");
  }

  function currentLevelData() {
    return LEVELS[state.currentLevel];
  }

  function currentTextData() {
    const level = currentLevelData();
    return level.texts[state.currentTextIndex];
  }

  function goToNextText() {
    const level = currentLevelData();
    state.currentTextIndex =
      (state.currentTextIndex + 1) % level.texts.length;
    state.currentQuestionIndex = 0;
    renderReader();
  }

  function goToTextByIndex(index) {
    const level = currentLevelData();
    if (index >= 0 && index < level.texts.length) {
      state.currentTextIndex = index;
      state.currentQuestionIndex = 0;
      renderReader();
    }
  }

  function buildTextListMenu() {
    const level = currentLevelData();
    textListMenu.innerHTML = "";
    level.texts.forEach((text, idx) => {
      const item = document.createElement("div");
      item.className = "dropdown-item";
      item.innerHTML = `
        <div class="dropdown-index">${idx + 1}/${level.texts.length}</div>
        <div>${text.emoji || "📖"} ${text.title}</div>
      `;
      item.addEventListener("click", () => {
        textListMenu.classList.remove("open");
        goToTextByIndex(idx);
      });
      textListMenu.appendChild(item);
    });
  }

  // ---------- RENDER READER ----------
  function renderReader() {
    const level = currentLevelData();
    const text = currentTextData();

    readerLevelLabel.textContent = `${level.name}`;
    readerEmoji.textContent = text.emoji || "📖";
    readerTitle.textContent = text.title;

    readerText.innerHTML = "";
    text.paragraphs.forEach((p) => {
      const el = document.createElement("p");
      el.textContent = p;
      readerText.appendChild(el);
    });

    textIndexLabel.textContent = `${state.currentTextIndex + 1} / ${level.texts.length}`;

    state.currentQuestionIndex = 0;
    renderQuestion();
  }

  // ---------- QUESTION LOGIC ----------
  function renderQuestion() {
    feedbackText.textContent = "";
    feedbackText.className = "feedback";
    allDoneMessage.style.display = "none";
    optionsContainer.innerHTML = "";

    const text = currentTextData();
    const qIndex = state.currentQuestionIndex;

    if (qIndex >= text.questions.length) {
      questionCounter.textContent = `All questions completed`;
      questionText.textContent = `You’ve answered all questions for this text.`;
      allDoneMessage.style.display = "flex";
      return;
    }

    const q = text.questions[qIndex];
    questionCounter.textContent = `Question ${qIndex + 1} of ${text.questions.length}`;
    questionText.textContent = q.prompt;

    if (q.type === "yesno" || q.type === "truefalse" || q.type === "mcq") {
      renderOptionButtons(q);
    } else if (q.type === "open") {
      renderOpenQuestion(q);
    }
  }

  function renderOptionButtons(q) {
    const wrapper = document.createElement("div");
    wrapper.className = "options-grid";
    q.options.forEach((optionText) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = optionText;
      btn.addEventListener("click", () => {
        handleOptionClick(btn, optionText, q.answer);
      });
      wrapper.appendChild(btn);
    });
    optionsContainer.appendChild(wrapper);
  }

  function handleOptionClick(button, chosen, correct) {
    const allOptionButtons = optionsContainer.querySelectorAll(".option-btn");

    if (normalizeText(chosen) === normalizeText(correct)) {
      allOptionButtons.forEach((b) => {
        b.disabled = true;
        if (b === button) {
          b.classList.add("correct");
        }
      });
      feedbackText.textContent = "Great! That’s correct.";
      feedbackText.classList.add("success");
      setTimeout(() => {
        state.currentQuestionIndex += 1;
        renderQuestion();
      }, 600);
    } else {
      button.classList.add("wrong");
      feedbackText.textContent = "Not quite. Try again.";
      feedbackText.classList.add("error");
      setTimeout(() => {
        button.classList.remove("wrong");
      }, 500);
    }
  }

  function renderOpenQuestion(q) {
    const inputRow = document.createElement("div");
    inputRow.className = "input-row";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "answer-input";
    input.placeholder = "Type your answer here";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-primary btn-small";
    btn.textContent = "Check";

    btn.addEventListener("click", () => {
      const userAnswer = input.value.trim();
      if (!userAnswer) {
        feedbackText.textContent = "Type your answer first.";
        feedbackText.classList.add("error");
        input.classList.add("error");
        return;
      }
      input.classList.remove("error");
      if (normalizeText(userAnswer) === normalizeText(q.answer)) {
        input.disabled = true;
        btn.disabled = true;
        feedbackText.textContent = "Nice! That’s correct.";
        feedbackText.classList.add("success");
        setTimeout(() => {
          state.currentQuestionIndex += 1;
          renderQuestion();
        }, 600);
      } else {
        feedbackText.textContent = "Try again.";
        feedbackText.classList.add("error");
        input.classList.add("error");
      }
    });

    input.addEventListener("input", () => {
      input.classList.remove("error");
      feedbackText.textContent = "";
      feedbackText.className = "feedback";
    });

    inputRow.appendChild(input);
    inputRow.appendChild(btn);
    optionsContainer.appendChild(inputRow);
  }

  function normalizeText(str) {
    return String(str).trim().toLowerCase();
  }

  // Start on main menu
  showScreen("menu");
});