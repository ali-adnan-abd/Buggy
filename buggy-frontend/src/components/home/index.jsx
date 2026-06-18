import './style.css'
import { Link } from "react-router-dom";


export function Home1() {
    const isLoggedIn = !!localStorage.getItem("token");

    function scroll() {
  const section = document.getElementById("learn-more");
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

    return (
        <div className='home1'>
            
                <div className="header">
                    Buggy Security Scanner
<div className="sec1">
                <div className="txt1">

                    <div className="part1">
                       <div> Find Your Weak Spots Before Hackers Do</div>
                    </div>

                    <div className="part2">
                            <p>
        Our comprehensive <strong>Buggy Security Scanner</strong> detects SQLi, 
        XSS, command injection, XXE, and 75+ more web app vulnerabilities
        in record time, using proprietary test payloads to prove their exploitability.
        </p>

    <p>
        Engineered for modern web apps architectures, it crawls SPAs and 
        JavaScript-heavy sites, uncovers hidden API endpoints, and navigates 
        complex authentication flows with ease.
    </p>

    <p>
        Each scan delivers a clear, customizable report with prioritized risks, 
        actionable evidence like screenshots and attack replays, and straightforward 
        remediation steps so you can fix issues faster.
                        </p>
                       
                        
                    </div>


                </div>
                
                    <div className="btns">
                        <button className='learn' onClick={scroll}>Learn More</button>  
                        <Link to={isLoggedIn ? "/scan" : "/login"} className="scan-btn">
                        <svg viewBox="0 0 24 24">
                         <path d="M8 5v14l11-7z" />
                        </svg>
                        Start Scan
                        </Link>
             </div>



            </div>
                </div>

            <img className='photo' src="/txt.jpg" />
            </div>
    )
}

export function Home2() {
    return (
        <div id="learn-more" className="home2">
            
        <hr className='h-line' />
        <h1>Common Web Vulnerabilities Explained</h1>
            

            <div className="type1">
                <h2 className='head'>
                1.XSS (Cross-Site Scripting) 
                </h2>
                <div className='p1'>
                <p className='bolded'>What it is:</p> 
                <p className='no-space'> XSS is a web vulnerability where an attacker injects malicious JavaScript code into a website.</p>
                <p className='no-space'>This script then runs in the browser of any user who opens that page</p>
                </div>
                

                <div className='p2'>
                <p className='bolded'> How it happens:</p>
                <p className='no-space'>It usually happens when a website displays user input without proper validation or escaping, such as:</p>
                <p className='no-space'>( Comments - Search boxes - Profiles - Forms )</p>
                </div>


                <div className='p3'>
                <p className='bolded'>What an attacker can do with XSS:</p> 
                <p className='no-space'>✔ Steal user cookies (session hijacking)</p>
                <p className='no-space'>✔ Redirect users to malicious websites</p>
                <p className='no-space'>✔ Inject fake login forms (phishing)</p>
                <p className='no-space'>✔ Modify page content</p>
                <p className='no-space'>✔ Perform actions on behalf of the user</p>
                </div>


                <div className='p4'>
                <p className='bolded'> How dangerous is it?</p> 
                <p className='no-space'>Very dangerous.</p>
                <p className='no-space'>If the site has logged-in users (like admin panels, dashboards, banking), attackers can fully control the victim’s session</p>
                </div>
                

                <hr className='h-line' />
            </div>
            

            
            <div className="type2">
                <h2 className='head up-space'>
                    2.SQLi(SQL Injection)
                </h2>

                <div className="p1">
                <p className='bolded'>What it is:</p>
                <p className='no-space'>SQL Injection is a vulnerability where an attacker injects malicious SQL commands into a website’s query to the database.</p>
                This happens if the website takes user input and puts it directly inside SQL statements without sanitization
                </div>

                <div className="p2">
                    <p className='bolded'>How it happens:</p>
                    <p className='no-space'>Example of vulnerable login query:</p>
                    <div className='sql-exp' id='ex1'>
                        <span className='purple'>SELECT </span>
                        <span className='black'>* </span>
                        <span className='purple'>FROM </span>
                        <span className='black'>users </span>
                        <span className='purple'>WHERE </span>
                        <span className='black'>username =</span>
                        <span className='green'>'$input'</span>
                        <span className='purple'> AND </span>
                        <span className='black'>password =</span>
                        <span className='green'>'$input'</span>
                        <span className='black'>;</span>
                    </div>
                    <p className='bolded'>If the attacker enters:</p>
                    <div className='sql-exp' id='ex2'>
                        <span className='black'>'OR'</span>
                        <span className='green'>1</span>
                        <span className='black'>'='</span>
                        <span className='green'>1</span>
                    </div>
                    <p>The query becomes valid and returns all users → login bypass.</p>
                </div>


                <div className="p3">
                    <p className='bolded'>What an attacker can do with SQL Injection:</p>
                    <p className='no-space'>✔ Read sensitive data (emails, passwords, credit cards)</p>
                    <p className='no-space'>✔ Bypass login and access admin accounts</p>
                    <p className='no-space'>✔ Edit or delete entire database tables</p>
                    <p className='no-space'>✔ Add new users with admin privileges</p>
                    <p className='no-space'>✔ Completely take control of the system</p>
                </div>

                <div className="p4">
                    <p className='bolded'>How dangerous is SQL Injection?</p>
                    <p className='no-space'>Extremely dangerous — usually more dangerous than XSS.</p>
                    <p className='no-space'>It can lead to: ( Full database leak - Data deletion - Website takeover - Financial loss - Legal issues )</p>
                </div>
                <hr className='h-line' />
            </div>




            <div className="type3">
                <h2 className='head'>
                3.CSRF(Cross-Site Request Forgery)
                </h2>
                <div className="p1">
                    <p className='bolded'>What it is:</p>
                    <p className='no-space'>CSRF is a web vulnerability where an attacker tricks a logged-in user into sending an unwanted request to a website.</p>
                    <p className='no-space'>The website thinks the request is legitimate because it comes from the user’s browser.</p>
                </div>
                <div className="p2">
                    <p className='bolded'>How it happens:</p>
                    <p className='no-space'> <span className='numbers'>1- </span> A user is logged in to a website (bank, dashboard, account).</p>
                    <p className='no-space'> <span className='numbers'>2- </span> The attacker sends the user a malicious link, image, or hidden form.</p>
                    <p className='no-space'> <span className='numbers'>3- </span> The browser automatically includes the user’s cookies/session when sending the request.</p>
                </div>
                <div className="p3">
                    <p className='bolded'>What an attacker can do with CSRF:</p>
                    <p className='no-space'>✔ Transfer money from the victim’s account</p>
                    <p className='no-space'>✔ Change the victim’s password or email</p>
                    <p className='no-space'>✔ Add a new admin user</p>
                    <p className='no-space'>✔ Make purchases</p>
                    <p className='no-space'>✔ Modify account settings</p>
                    <p className='no-space'>✔ Perform any sensitive action that relies only on cookies</p>
                </div>
                <div className="p4">
                    <p className='bolded'>How dangerous is it?</p>
                    <p className='no-space'>Very dangerous.</p>
                    <p className='no-space'>If the user is logged in, the attacker can execute critical actions without the user knowing.</p>
                    <p className='no-space'>The website cannot tell whether the request came from the real user or a malicious page.</p>
                </div>
            </div>
            <div id='end'></div>
    </div>
    )
   
}