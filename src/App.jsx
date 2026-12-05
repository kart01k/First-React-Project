import React from 'react'
import Card from './Components/Card'


  const jobOpenings = [
  {
    id: 1,
    img: 'https://www.google.com/s2/favicons?domain=figma.com&sz=128',
    companyName: 'Figma',
    role: 'UX Designer',
    hourlyRate: '$45–$60/hr',
    tags: ['Full-Time', 'In office'],
    city: 'Bangalore, India',
    datePosted: '5 days ago',
  },
  {
    id: 2,
    img: 'https://www.google.com/s2/favicons?domain=stripe.com&sz=128',
    companyName: 'Stripe',
    role: 'Frontend Developer',
    hourlyRate: '$55–$75/hr',
    tags: ['Full-Time', 'Remote'],
    city: 'Mumbai, India',
    datePosted: '1 day ago',
  },
  {
    id: 3,
    img: 'https://www.google.com/s2/favicons?domain=notion.so&sz=128',
    companyName: 'Notion',
    role: 'Product Designer',
    hourlyRate: '$40–$58/hr',
    tags: ['Part-Time', 'Remote'],
    city: 'Pune, India',
    datePosted: '3 days ago',
  },
  {
    id: 4,
    img: 'https://www.google.com/s2/favicons?domain=airbnb.com&sz=128',
    companyName: 'Airbnb',
    role: 'Software Engineer',
    hourlyRate: '$60–$85/hr',
    tags: ['Full-Time', 'Hybrid'],
    city: 'Hyderabad, India',
    datePosted: '2 days ago',
  },
  {
    id: 5,
    img: 'https://www.google.com/s2/favicons?domain=spotify.com&sz=128',
    companyName: 'Spotify',
    role: 'Content Strategist',
    hourlyRate: '$32–$45/hr',
    tags: ['Part-Time', 'Remote'],
    city: 'Chennai, India',
    datePosted: '4 days ago',
  },
  {
    id: 6,
    img: 'https://www.google.com/s2/favicons?domain=shopify.com&sz=128',
    companyName: 'Shopify',
    role: 'UX Researcher',
    hourlyRate: '$42–$60/hr',
    tags: ['Full-Time', 'Remote'],
    city: 'Delhi, India',
    datePosted: '1 day ago',
  },
  {
    id: 7,
    img: 'https://www.google.com/s2/favicons?domain=adobe.com&sz=128',
    companyName: 'Adobe',
    role: 'Visual Designer',
    hourlyRate: '$38–$52/hr',
    tags: ['Contract', 'Hybrid'],
    city: 'Bangalore, India',
    datePosted: '6 days ago',
  },
  {
    id: 8,
    img: 'https://www.google.com/s2/favicons?domain=atlassian.com&sz=128',
    companyName: 'Atlassian',
    role: 'Product Manager',
    hourlyRate: '$50–$72/hr',
    tags: ['Full-Time', 'In office'],
    city: 'Bengaluru, India',
    datePosted: '3 days ago',
  },
  {
    id: 9,
    img: 'https://www.google.com/s2/favicons?domain=canva.com&sz=128',
    companyName: 'Canva',
    role: 'Motion Designer',
    hourlyRate: '$35–$48/hr',
    tags: ['Part-Time', 'Hybrid'],
    city: 'Kochi, India',
    datePosted: '2 days ago',
  },
  {
    id: 10,
    img: 'https://www.google.com/s2/favicons?domain=linear.app&sz=128',
    companyName: 'Linear',
    role: 'Customer Support Specialist',
    hourlyRate: '$28–$40/hr',
    tags: ['Full-Time', 'Remote'],
    city: 'Jaipur, India',
    datePosted: '7 days ago',
  },
  {
    id: 11,
    img: 'https://www.google.com/s2/favicons?domain=google.com&sz=128',
    companyName: 'Google',
    role: 'Data Analyst',
    hourlyRate: '$48–$68/hr',
    tags: ['Full-Time', 'Hybrid'],
    city: 'Bangalore, India',
    datePosted: '2 days ago',
  },
  {
    id: 12,
    img: 'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128',
    companyName: 'Microsoft',
    role: 'Cloud Engineer',
    hourlyRate: '$52–$74/hr',
    tags: ['Full-Time', 'Remote'],
    city: 'Hyderabad, India',
    datePosted: '1 day ago',
  },
  {
    id: 13,
    img: 'https://www.google.com/s2/favicons?domain=amazon.com&sz=128',
    companyName: 'Amazon',
    role: 'Product Designer',
    hourlyRate: '$44–$62/hr',
    tags: ['Contract', 'In office'],
    city: 'Chennai, India',
    datePosted: '4 days ago',
  },
  {
    id: 14,
    img: 'https://www.google.com/s2/favicons?domain=netflix.com&sz=128',
    companyName: 'Netflix',
    role: 'Content Designer',
    hourlyRate: '$40–$57/hr',
    tags: ['Part-Time', 'Remote'],
    city: 'Mumbai, India',
    datePosted: '3 days ago',
  },
  {
    id: 15,
    img: 'https://www.google.com/s2/favicons?domain=zoom.us&sz=128',
    companyName: 'Zoom',
    role: 'QA Engineer',
    hourlyRate: '$36–$51/hr',
    tags: ['Full-Time', 'Hybrid'],
    city: 'Pune, India',
    datePosted: '6 days ago',
  },
  {
    id: 16,
    img: 'https://www.google.com/s2/favicons?domain=hubspot.com&sz=128',
    companyName: 'HubSpot',
    role: 'Marketing Specialist',
    hourlyRate: '$30–$44/hr',
    tags: ['Part-Time', 'Remote'],
    city: 'Delhi, India',
    datePosted: '2 days ago',
  },
  {
    id: 17,
    img: 'https://www.google.com/s2/favicons?domain=dropbox.com&sz=128',
    companyName: 'Dropbox',
    role: 'Backend Developer',
    hourlyRate: '$58–$80/hr',
    tags: ['Full-Time', 'Remote'],
    city: 'Bengaluru, India',
    datePosted: '5 days ago',
  },
  {
    id: 18,
    img: 'https://www.google.com/s2/favicons?domain=github.com&sz=128',
    companyName: 'GitHub',
    role: 'Developer Advocate',
    hourlyRate: '$46–$64/hr',
    tags: ['Contract', 'Remote'],
    city: 'Kochi, India',
    datePosted: '1 day ago',
  },
  {
    id: 19,
    img: 'https://www.google.com/s2/favicons?domain=salesforce.com&sz=128',
    companyName: 'Salesforce',
    role: 'Business Analyst',
    hourlyRate: '$39–$55/hr',
    tags: ['Full-Time', 'In office'],
    city: 'Ahmedabad, India',
    datePosted: '3 days ago',
  },
  {
    id: 20,
    img: 'https://www.google.com/s2/favicons?domain=uber.com&sz=128',
    companyName: 'Uber',
    role: 'Mobile App Developer',
    hourlyRate: '$50–$70/hr',
    tags: ['Full-Time', 'Hybrid'],
    city: 'Jaipur, India',
    datePosted: '4 days ago',
  },
]

function App() {
  return (
    <div className="app">
      <div className="page-header">
        <h1>My first react project</h1>
      </div>
      <div className="parent">
        {jobOpenings.map(function (job) {
          return (
            <Card
              key={job.id}
              img={job.img}
              companyName={job.companyName}
              role={job.role}
              hourlyRate={job.hourlyRate}
              tags={job.tags}
              city={job.city}
              datePosted={job.datePosted}
            />
          )
        })}
      </div>
    </div>
  )
}

export default App
