# Learning Reflection

Building ContextVocab changed how I think about vocabulary tools. At first, I focused on the core flow: selecting a word, extracting its sentence, saving a meaning, and recalling it later. When I tested the interface as a first-time user, I realized that a visible page does not automatically explain when to click a word or why a personal definition matters. That led to the guided tutorial in Version 2. In Version 3, I reduced the interruption by replacing automatic startup with a first-visit prompt and a manual tutorial button.

The most meaningful revision was separating instruction from the learning task. The tour now highlights a real control and moves forward after the learner actually starts reading, captures a word, or saves a card. I also added an empty reading field, a Load example action, learning statistics, and clear next-review information.

One technical challenge was preserving existing cards while adding new tutorial and statistics data. I solved this by using separate storage keys and retaining the original notebook schema. The project taught me that useful AI-assisted development requires testing observable behavior, reviewing the interface, and making deliberate scope decisions.

