import axios from "axios";
import react from "react";
import {useNavigate} from "react-router-dom";
import {  Bell , CircleUser , Search , House, LayoutGrid ,SquarePlus, Bookmark, LogOut , Goal, ChartLine,Handshake , Clock9, X ,SquareText, Clock , Check, ArrowRight, MoveUp , CalendarDays, BriefcaseBusiness, MoveDown, MoveRight } from "lucide-react";
import IITDLOGO from "../assets/IITDLOGO.png";
import "../pagesCSS/MainDashboard.css";
import { useLocation } from "react-router-dom";
import{useState , useEffect } from "react";

function MainDashboard(){
    const navigate  = useNavigate();
    const location = useLocation();

    const email = location.state?.email;
    const name = email?.split("@")[0];
    const displayName  = name? name.charAt(0).toUpperCase() + name.slice(1): "";

    console.log("Main location state:", location.state);
console.log("Email in Main:", email);

    const[application , setApplication] = useState([]);
        useEffect(()=>{
          const fetchApplication = async()=>{
            try {
              const response = await axios.get("https://job-application-tracker-api-uois.onrender.com/applicationapi/getApplication");
              setApplication(response.data.appli);
            } catch (error) {
                console.log("Error fetching applications:", error);
            }
          }
          fetchApplication();
        }, []);
       console.log("Application state:", application);
         const[currentpage , setCurrentPage] = useState(0);
           const jobsperpage = 5;
    const startIndex = currentpage *jobsperpage;
    // const visiblejob = application.slice(startIndex , startIndex+jobsperpage);
    const visiblejob = [...application]
  .sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt))
  .slice(startIndex, startIndex + jobsperpage);

  const countInterview = application.filter((job)=> job.status === "Interview").length;
  const countPending = application.filter((job)=> job.status === "Pending").length;
  const countRejected = application.filter((job)=> job.status === "Rejected").length;

    return(
        <div className="bdy">
            <div className="Topheading">
    <div className="topalignment1">
        <div className="logotitle">
          <img
            src={IITDLOGO}
            alt="loading...."
            style={{ height: "60px", width: "63px", marginTop: "8px" }}
          onClick={()=> navigate("/")} />
          <h1>Job Application Tracker</h1>
        </div>
        <div className="bell">
            <div> <input type="text" placeholder="Search Jobs , Companies.." />  <Search  size={19}/>  </div>
            <div className="user">  
                <span><Bell size={29} style={{color: "#f5b501"  }}/></span>
                <span><CircleUser size={29} style={{color: "#f5b501"}} /></span>
            </div>
            
        </div>

       
        
      </div>
            </div>
            {/* //Bottom part  */}
            <div className="BottomContent">
                <div className="pt1">
                    <div>
                        <div className="bt1"> <House   /> Dashboard</div>
                    <div className="bt1" onClick={()=>(navigate("/Applications"))}> <LayoutGrid />Application</div>
                    <div className="bt1" onClick={()=>(navigate("/Add"))}> <SquarePlus />Add Applications</div>
                    <div className="bt1" onClick={()=>(navigate("/SavedJobs"))}> <Bookmark />Saved Jobs</div>
                    <div className="bt1" onClick={()=>(navigate("/Profile", {
    state: {
        email: email
    }
}))}> <CircleUser  />Profile</div>
                    <div className="bt1" onClick={()=>(navigate("/Logout"))}> <LogOut />Logout</div>
                    </div>
                    
                    <div className="goal"> <Goal  size={34}/>Small steps everyday leads to big career goals</div>
                </div>
                <div className="pt2">
                    <div className="pt2top">
                       <div>
                         <div className="userName">Hey! {displayName} </div>
                         <div className="tagline">Track your job applications, stay organised , and never miss opportunity</div>
                       </div>
                        <div className="todaydate"> <CalendarDays />{new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).replace(",", " ,")}</div>
  {/* mongodb+srv://AniyaJain:Aniyajain%407089@cluster0.fdkcly7.mongodb.net/Aniyajain@7089/ApplicationTracker
  mongodb+srv://<db_username>:<db_password>@cluster0.fdkcly7.mongodb.net/</db_password>
  MONGO_URI=mongodb+srv://AniyaJain:Aniyajain%407089@cluster0.fdkcly7.mongodb.net/ApplicationTracker?retryWrites=true&w=majority */}
                    </div>
                   <div className="statsArrange">
                     <div className="stats1">
                        <div className="iconSize"><SquareText  style={{color:"white" , backgroundColor: "#f5b501", borderRadius: "20px"}}/></div>
                        <div className="App">Total Application</div>
                        <div className="count">{application.length}</div>
                        <div className="updateInStats"> <MoveUp  size={13}/> + 2 this week</div>
                    </div>
                     <div className="stats2">
                        <div className="iconSize"><Check  style={{color:"white" , backgroundColor: "green", borderRadius: "20px"}}/></div>
                        <div className="App">Interviews</div>
                        <div className="count">{countInterview}</div>
                        <div className="updateInStats"> <MoveUp  size={11}/> + 1 this week</div>
                    </div>
                     <div className="stats3">
                        <div className="iconSize"><Clock  style={{color:"white" , backgroundColor: "blue", borderRadius: "20px"}}/></div>
                        <div className="App">Pending</div>
                        <div className="count">{countPending}</div>
                        <div className="updateInStats"> No Change</div>
                    </div>
                    <div className="stats4">
                        <div className="iconSize"><X   style={{color:"white" , backgroundColor: "red", borderRadius: "20px"}}/></div>
                        <div className="App">Rejected</div>
                        <div className="count">{countRejected}</div>
                        <div className="updateInStats"> <MoveDown size={10}/> + 2 this week</div>
                    </div>
                   
                    
                   </div>
                   <div className="pt2bx3">
                    <div className="briefcase">
                        <div className="RecentIcon"> <BriefcaseBusiness size={29} style={{color: "#f5b501"}}/>Recent Applications</div>
                    <div className="ViewAll" onClick={()=>(navigate("/Applications"))}>View All <MoveRight /></div>
                    </div>
                    <div>
                        <table>
                            <thead>
                                <tr className="headingrow">
                                    <th>Company </th>
                                    <th>Role</th>
                                    <th>Applied On</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                                 </thead>
                                {/* <tr className="dataOfTable">
                                    <td>TCS</td>
                                    <td>Software Developer Intern</td>
                                    <td>Sep 28, 2025</td>
                                    <td><span className="interview">Interview</span></td>
                                    <td>...</td>
  
                                </tr>
                                <tr className="dataOfTable">
                                    <td>Accenture</td>
                                    <td>Web Developer Intern</td>
                                    <td>Sep 26, 2025</td>
                                    <td> <span className="Applied">Applied</span></td>
                                    <td>...</td>
                                </tr> */}
                                
                                {/* <tr className="dataOfTable">
                                    <td>Flipkart</td>
                                    <td>Research Intern</td>
                                    <td>Aug 28, 2026</td>
                                    <td>
                                        <span className="Applied">Applied</span>
                                    </td>
                                    <td>...</td>

                                </tr>
                                <tr className="dataOfTable">
                                     <td>Google</td>
                                    <td>Software Engineer Intern</td>
                                    <td>July 28, 2025</td>
                                    <td>
                                        <span className="interview">Interview</span>
                                    </td>
                                    <td>...</td>
                                </tr>
                                <tr className="dataOfTable">
                                    <td>Microsoft</td>
                                    <td>SDE Intern</td>
                                    <td>Sep 28, 2025</td>
                                    <td > <span className="Reject">Rejected</span></td>
                                    <td>...</td>
                                </tr>
                            </thead> */}
                            <tbody>
  {visiblejob.map((job) => (
    <tr className="dataOfTable" key={job._id}>

      <td>{job.company}</td>

      <td>{job.jobTitle}</td>

      <td>
        {new Date(job.appliedAt).toLocaleDateString("en-IN")}
      </td>

      <td>
        <span
          className={
            job.status === "Applied"
              ? "Applied"
              : job.status === "Interview"
              ? "interview"
              : job.status === "Rejected"
              ? "Reject"
              : "Applied"
          }
        >
          {job.status}
        </span>
      </td>

      <td>...</td>

    </tr>
  ))}
</tbody>
                        </table>
                    </div>
                   </div>
                </div>
                <div className="pt3">
                    <div className="bx1pt3">
                        <div className="quickAct">Quick Actions</div>
                        <div className="Browsejobs" onClick={()=>(navigate("/Add"))}> <Handshake />Browse Jobs</div>
                        <div className="Browsejobs" onClick={()=>(navigate("/Applications"))}> <ChartLine />View Insights</div>

                    </div>
                    <div className="bx2pt3">
                        <div className="recentAct"> <Clock9 />Recent Activity</div>
                        <div className="applied">
                            <div><Check style={{color: "green" , backgroundColor: "#98FB98",  borderRadius: "50%"}}/></div>
                            <div className="status">  Applied <div className="Company">TCS <span> • SDE - I</span></div></div>
                        <div className="time">Today , 10:35 PM</div>
                        </div>
                        <div className="applied">
                            <div><Clock style={{color: "blue"}}/> </div>
                            <div  className="status"> Interview Scheduled <div className="Company">Accenture <span> • SDE Intern</span></div></div>
                        <div className="time">2 Oct 2026</div>
                        </div>
                        <div className="applied">
                            <div><SquareText style={{color: "#f5b501" , borderRadius: "50%", backgroundColor: "#fdeac7"}}/></div>
                            <div  className="status"> Application Updated <div className="Company">Flipkart <span> • SDE Intern</span></div></div>
                        <div className="time">25 Sept 2026</div>
                        </div>
                         <div className="applied">
                            <div><X style={{color: "red" , borderRadius: "50%", backgroundColor: "#FFA07A"}} /></div>
                            <div  className="status"> Rejected <div className="Company">Google <span> • SDE Intern</span></div></div>
                        <div className="time">29 Sept 2026</div>
                        </div>

                        <div className="ViewAct">View All Activity <ArrowRight  size={15}/></div>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default MainDashboard;