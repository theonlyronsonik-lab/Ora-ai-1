import Link from 'next/link'
export default function Header(){
  return (
    <header className='header'>
      <div className='container header-inner'>
        <Link href='/'><a className='brand'><img src='/logo.svg' alt='Ora-AI'/></a></Link>
        <nav className='nav'>
          <Link href='/'><a>Home</a></Link>
          <Link href='/features'><a>Features</a></Link>
          <Link href='/pricing'><a>Pricing</a></Link>
          <Link href='/about'><a>About</a></Link>
          <Link href='/contact'><a>Contact</a></Link>
        </nav>
      </div>
    </header>
  )
}
