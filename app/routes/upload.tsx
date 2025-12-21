import React, { useState, type FormEvent } from 'react'
import Navbar from '~/components/Navbar'

const Upload = () => {

    const [isProcessing, setIsProcessing] = useState(false);
    const [statusText, setStatusText] = useState('')

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {console.log()}

  return (
    <div>
      <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar />
      <section className="main-section">
        <div className="page-heading py-16">
            <h1>Smart Feedback for your dream Job</h1>
            {isProcessing ? (
                <>
                    <h2>{statusText}</h2>
                    <img src='/images/resume-scan.gif' className='w-full'/>
                </>
            ) : (
                <h2>Drop your resume for an ATS score and improvement tips.</h2>
            )}
            {
                !isProcessing && (
                    <form id='form' onSubmit={handleSubmit} className='flex flex-col gap-4 mt-8'>
                        <div className="form-div">
                            <label htmlFor="company-name">
                                Company Name
                            </label>
                            <input type="text" name='company-name' placeholder='Company Name' id='company-name'/>
                        </div>
                        <div className="form-div">
                            <label htmlFor="job-title">
                                Job Title
                            </label>
                            <input type="text" name='job-title' placeholder='Job Title' id='job-title'/>
                        </div>
                        <div className="form-div">
                            <label htmlFor="job-description">
                                Job Description
                            </label>
                            <input type="text" name='job-description' placeholder='Job Description' id='job-description'/>
                        </div>
                    </form>
                )
            }
        </div>
      </section>
    </main>
    </div>
  )
}

export default Upload
