import './App.css'


function App() {
  const studentName: string = "Famara Niere"
  const course: string = "Bachelor of Science in Information Technology"
  const gender: string = "Female"
  const age: number = 19
  const placeBirth: string = "Baguio City"
  const contactNo: number = 639466402650
  const email: string = "20245744@s.ubaguio.edu"
  const strand: string = "ABM "
  const isEnrolled: boolean = true

  const subjects: string[] = ["Applications Development 1","Data Structures",
    "Web Development","Database Management","Physical Education"]

  return (
    <>
    <h2>Personal Information</h2>
      <h1>{studentName}</h1>
      <h1>{gender}</h1>
      <h1>{age}</h1>
      <h1>{placeBirth}</h1>
      <h1>{contactNo}</h1>
      <h1>{email}</h1>


      <h2>Education</h2>
      <p>{course}</p>
      <p>University of Baguio</p>

      <h2>Enrollment Status</h2>
      <p>{isEnrolled ? "Student is enrolled" : "Student is not enrolled"}</p>

      <h2>Subjects</h2>
      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
      <h1>HIGH SCHOOL</h1>
      <p>{strand}</p>
      <p>Baguio City National High School</p>

      <h1>ELEMENTARY</h1>
      <p>Baguio Central School</p>

      <h2>Awards & Recognition</h2>
      <p>Loyalty Award</p>

      <h2>Skills & Talents</h2>
      <p>Basketball</p>
      <p>Drawing</p>
    </>
  )
}

export default App