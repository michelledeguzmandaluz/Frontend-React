const Header = ({name, course, users}) => {
  return (
    <>
      <h1 className="font-[Open_Sans] text-3xl text-right bg-red-300 p-5">{name}</h1>
      <h1 className="font-mono text-2xl text-center bg-red-200 m-5 p-5 rounded-full" >{course}</h1>


    </>
  )
}

export default Header
