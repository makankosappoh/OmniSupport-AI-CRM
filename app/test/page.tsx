import React from 'react'
import Script from 'next/script';

const Page = () => {
  return (
    <div>
        <h1>TESTING PAGE WEBSITE</h1>
        <p>This is a test page for chatbot widget like say for BPIT site</p>

      <Script 
      src="http://localhost:3000/widget.js" data-id="76fcdeae-706a-430d-8b4f-995c67396fc2" defer>

      </Script>
    </div>
  )
}

export default Page
