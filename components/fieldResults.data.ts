// Content of the Field results section: raw footage and a performance
// envelope side by side, with no flight, site or date attached to anything.
// Copy rule: say the benefit, never the mechanism, and no upper bound of
// performance.

export type Clip = {
  src: string
  poster: string
  // two or three words shown on the clip: terrain or conditions, never a place
  caption: string
  alt: string
}

export const FOOTAGE: Clip[] = [
  {
    src: '/videos/field/field-01.mp4',
    poster: '/videos/field/field-01.jpg',
    caption: 'Forest and tracks · gusts',
    alt: 'Onboard footage over forest and tracks',
  },
  {
    src: '/videos/field/field-02.mp4',
    poster: '/videos/field/field-02.jpg',
    caption: 'Into the fog',
    alt: 'Onboard footage as the view fades into fog',
  },
  {
    src: '/videos/field/field-03.mp4',
    poster: '/videos/field/field-03.jpg',
    caption: 'Mountain relief · strong wind',
    alt: 'Onboard footage over rocky mountain terrain and a winding road',
  },
  {
    src: '/videos/field/field-04.mp4',
    poster: '/videos/field/field-04.jpg',
    caption: 'Roads and forest',
    alt: 'Onboard footage over forest and a road',
  },
]

export type Spec = {
  id: 'accuracy' | 'speed' | 'height' | 'agility' | 'weather' | 'continuity'
  label: string
  value: string
  body: string
}

// The performance envelope.
export const ENVELOPE: Spec[] = [
  {
    id: 'accuracy',
    label: 'Accuracy',
    value: 'Under 3 m',
    body: 'Median position error in cruise, computed live on board.',
  },
  {
    id: 'speed',
    label: 'Speed',
    value: 'At speed',
    body: 'Flown fast, over mountain relief.',
  },
  {
    id: 'height',
    label: 'Height',
    value: 'From 10 m',
    body: 'Holds its position from under 10 m above the ground.',
  },
  {
    id: 'agility',
    label: 'Agility',
    value: 'Hard manoeuvres',
    body: 'Tight turns and steep banks, position held.',
  },
  {
    id: 'weather',
    label: 'Weather',
    value: 'Fog, gusts, low cloud',
    body: 'Flown in fog, gusts and low cloud.',
  },
  {
    id: 'continuity',
    label: 'Continuity',
    value: 'Land, take off again',
    body: 'Position held through landing and re-take-off, without starting over.',
  },
]
