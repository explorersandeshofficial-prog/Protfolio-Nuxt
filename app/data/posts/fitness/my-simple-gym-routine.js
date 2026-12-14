import { photo } from '../../photo'

export default {
  slug: 'my-simple-gym-routine',
  title: 'My simple gym routine (and the rules I follow)',
  date: '2026-12-14',
  readTime: '5 min read',
  excerpt:
    'No fancy program. Warm up, lift with good form, add a little weight over time, rest well. A simple gym plan anyone can start with, and the habits that keep me going.',
  image: photo('fitness-gym-squat'),
  imageAlt: 'A man doing a barbell squat in a gym, with knee wraps and weight plates on the bar',
  imageCredit: 'Олександр Єрмоленко, CC BY-SA 4.0, via Wikimedia Commons',
  imageCreditLink: 'https://commons.wikimedia.org/wiki/File:Serhii_Dukhota_performing_a_squat_in_a_gym.jpg',
  body: [
    'The gym is part of my normal day, just like going to work. I don’t follow a fancy program. I follow a few simple rules, and I show up.',
    'If you want to start, this is a simple plan that works well for beginners. Change it to fit your body and your time.',
    {
      type: 'note',
      label: 'About the photos',
      text: 'The photos here are free photos from Wikimedia Commons, not my own. The names of the people who took them are under each photo.',
    },

    { type: 'heading', text: 'Why I go to the gym' },
    {
      type: 'list',
      items: [
        'Strong legs make hills, treks and long bike rides easier.',
        'A strong core and back help with a desk job, and in futsal.',
        'It is the one hour of the day that is only about me.',
        'After a workout, I feel fresh for the rest of the day.',
      ],
    },

    { type: 'heading', text: 'A simple week' },
    'One easy way is to split the body into three days and repeat. Each day works different muscles, so the others get time to rest.',
    {
      type: 'facts',
      items: [
        { label: 'Push day', value: 'Chest, shoulders, triceps' },
        { label: 'Pull day', value: 'Back, biceps' },
        { label: 'Leg day', value: 'Thighs, hips, calves, core' },
        { label: 'Then', value: 'Repeat, or rest a day' },
        { label: 'Each workout', value: 'About 45–60 minutes' },
        { label: 'Each exercise', value: '3 sets of 8–12 reps' },
      ],
    },

    { type: 'heading', text: 'Good exercises to start with' },
    {
      type: 'list',
      items: [
        'Push: push-ups, bench press, shoulder press, dips.',
        'Pull: pull-ups or lat pulldown, rows, biceps curls.',
        'Legs: squats, lunges, Romanian deadlifts, calf raises.',
        'Core: plank, side plank, leg raises.',
      ],
    },
    {
      type: 'image',
      src: photo('fitness-dumbbell'),
      alt: 'A person in workout clothes holding a red dumbbell towards the camera',
      caption: 'Start light. Good form first, heavy weights later.',
      credit: 'Shixart1985, CC BY 2.0, via Wikimedia Commons',
      creditLink: 'https://commons.wikimedia.org/wiki/File:Fitness_enthusiast_lifts_vibrant_dumbbell_during_home_workout.jpg',
    },

    { type: 'heading', text: 'The rules I follow' },
    { type: 'heading', text: '1. Warm up first' },
    'Five to ten minutes of easy cardio, like cycling or a fast walk, then a light set of the first exercise. Warm muscles lift better and get hurt less.',
    { type: 'heading', text: '2. Form before weight' },
    'Lift a weight you can control from start to end. If you have to swing your body or bounce the bar, it is too heavy. Ask a trainer or a friend to watch your form when you are new.',
    { type: 'heading', text: '3. Add a little, slowly' },
    'When 12 reps feel easy, add a little weight or one more set. Small steps every week add up to big changes in a few months.',
    { type: 'heading', text: '4. Rest is part of training' },
    'Muscles grow when you rest, not while you lift. Sleep well, and don’t train the same muscles hard two days in a row.',
    { type: 'heading', text: '5. Eat simple food' },
    'Eat enough protein: eggs, dal, chickpeas, paneer, milk, chicken or fish. Add rice or roti for energy, and vegetables and fruit. Drink plenty of water.',
    { type: 'heading', text: '6. Show up' },
    'The best plan is the one you keep doing. A short workout is better than no workout. On busy days, even 20 minutes counts.',

    { type: 'heading', text: 'Stretch at the end' },
    'After lifting, I spend a few minutes stretching the muscles I worked. It helps me feel less stiff the next day, especially before a futsal game or a hike.',
    {
      type: 'image',
      src: photo('fitness-stretching'),
      alt: 'A man stretching his leg on an empty road under a bright white sky',
      caption: 'A few minutes of stretching goes a long way.',
      credit: 'Abigail Keenan, CC0, via Wikimedia Commons',
      creditLink: 'https://commons.wikimedia.org/wiki/File:Stretching_before_a_run_(Unsplash).jpg',
    },
    {
      type: 'note',
      label: 'Be safe',
      text: 'If something hurts in a sharp way, stop. Muscle tiredness is normal, joint pain is not. If you have a health problem, talk to a doctor before you start lifting.',
    },
    { type: 'link', to: '/blogs/how-i-stay-fit-my-normal-days', text: 'Read how I stay fit day to day' },
    { type: 'link', to: '/blogs/futsal-these-days', text: 'Read why I play futsal these days' },
  ],
}
