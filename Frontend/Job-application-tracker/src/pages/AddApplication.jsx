import axios from "axios";
import "../pagesCSS/AddApplication.css";
// import "react-toastify/dist/ReactToastify.css";
import {
  Search,
  Bell,
  CircleUser,
  LogOut,
  Bookmark,
  SquarePlus,
  LayoutGrid,
  House,
  Goal,
  BriefcaseBusiness,
  MapPin,
  ChartNoAxesColumnIncreasing,
  IndianRupee,
  RotateCcw,
  StarCheck,
  SquareArrowOutUpRight,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import IITDLOGO from "../assets/IITDLOGO.png";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
function AddApplication() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("Any Location");
  const [jobtype, setJobType] = useState("");
  const [experience, setExperience] = useState("Any Experience");
  const [salary, setSalary] = useState(0);
  const [jobs, setjobs] = useState([]);
  const [currentpage, setCurrentpage] = useState(0);
  const [saved, setSaved] = useState(() => {
    return JSON.parse(localStorage.getItem("savedJobs")) || [];
  });
  const[ appliedJobs , setAppliedJobs] = useState([]);
  const Appliedapplication = async (job) => {
    try {
      const response = await axios.post(
        "https://job-application-tracker-api-uois.onrender.com/applicationapi/createApplication",
        {
          jobId: job.link.split("/").pop(),
          jobTitle: job.title,
          company: job.company,
          location: job.location,
          jobtype: job.type,
        },
      );
 console.log(response.data);
      if (response.status == 201) {
        toast.success("Applied Successfully");
         return true;
      }
      console.log(response.data);
    } catch (error) {
      if (error.response && error.response.status == 409) {
        toast.info("Already Applied");
      } else {
        toast.error("something went wrong");
      }
    }
    return false;
  };

  const JobData = async () => {
    try {
      const response = await axios.post(
        "https://job-application-tracker-api-uois.onrender.com/jobapi/createJob",
        {
          title: title,
          location: location,
          jobtype: jobtype,
          experience: experience,
          salary: salary,
        },
      );
      console.log("Application response:", response.data);
      if (response.status == 200) {
        toast.success("Data send successfully");
        setjobs(response.data.jobs.jobs);
        setCurrentpage(0);
      }
      console.log(response.data);
      console.log(jobs);
      
      // console.log("Complete response:", response.data);
      console.log("Jobs:", response.data.jobs);
      console.log("Is Array:", Array.isArray(response.data.jobs.jobs));
    } catch (error) {
       console.log("Application error:", error.response?.data || error.message);
      if (error.response && error.response.status == 500) {
        toast.error("Enter all  data correctly");
      } else {
        toast.error("something went wrong");
      }
    }
  };
  const jobsperpage = 2;
  const startIndex = currentpage * jobsperpage;
  const visiblejobs = jobs.slice(startIndex, startIndex + jobsperpage);
  // console.log(saved);
//   console.log("Total Jobs:", jobs.length);
// console.log("Current Page:", currentpage);
// console.log("Start Index:", startIndex);
// console.log("Visible Jobs:", visiblejobs);
// console.log("Visible Jobs Count:", visiblejobs.length);

// useEffect(() => {
//     console.log("Jobs state updated:", jobs);
//     console.log("Total jobs:", jobs.length);
// }, [jobs]);
// console.log("All jobs:", jobs);
// console.log("First job ID:", jobs[0]?.id);
// console.log("First job ID safe:", Number.isSafeInteger(jobs[0]?.id));

  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(saved));
  }, [saved]);
  return (
    <>
      <div>
        <div className="topalignment1">
          <div className="logotitle">
            <img
              src={IITDLOGO}
              alt="loading...."
              style={{ height: "60px", width: "63px", marginTop: "8px" }}
              onClick={() => navigate("/")}
            />
            <h1>Job Application Tracker</h1>
          </div>
          <ToastContainer />
          <div className="bell">
            <div>
              {" "}
              <input type="text" placeholder="Search Jobs , Companies.." />{" "}
              <Search size={19} />{" "}
            </div>
            <div className="user">
              <span>
                <Bell size={29} style={{ color: "#f5b501" }} />
              </span>
              <span>
                <CircleUser size={29} style={{ color: "#f5b501" }} />
              </span>
            </div>
          </div>
        </div>
        <div className="Bottom">
          <div className="pt1">
            <div>
              <div className="bt1" onClick={() => navigate("/Main")}>
                {" "}
                <House /> Dashboard
              </div>
              <div className="bt1" onClick={() => navigate("/Applications")}>
                {" "}
                <LayoutGrid />
                Application
              </div>
              <div className="bt1" onClick={() => navigate("/Add")}>
                {" "}
                <SquarePlus />
                Add Applications
              </div>
              <div className="bt1" onClick={() => navigate("/SavedJobs")}>
                {" "}
                <Bookmark />
                Saved Jobs
              </div>
              <div className="bt1" onClick={() => navigate("/Profile")}>
                {" "}
                <CircleUser />
                Profile
              </div>
              <div className="bt1" onClick={() => navigate("/Logout")}>
                {" "}
                <LogOut />
                Logout
              </div>
            </div>

            <div className="goal">
              {" "}
              <Goal size={34} />
              Small steps everyday leads to big career goals
            </div>
          </div>
{/* <button onClick={() => toast.success("Testing Toast!")}>
    Test Toast
</button> */}
          <div className="pt2">
            <div className="Headlinept2">
              <BriefcaseBusiness size={32} />
              Find Next Opportunity
            </div>
            <div className="Subheadingpt2">
              Search and explore the latest job openings. Apply to your dream
              jobs abd keep track of them here.
            </div>
            <div className="resultJob">
              <div className="searchDetails">
                <div className="searchJobs">Search Jobs</div>
                <input
                  type="search"
                  placeholder="e.g. Software Engineer , React, etc"
                  onChange={(e) => setTitle(e.target.value)}
                  className="dropdownCity"
                />
                <div className="rupee">
                  <MapPin size={19} style={{ color: "black" }} />
                  Location
                </div>
                <select
                  className="dropdownCity"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                >
                  <option value="Any Location">Any Location </option>
                  <option value="Delhi">Delhi</option>
                  <option value="banglore">banglore</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Pune">Pune</option>
                  <option value="Hydrabad">Hydrabad</option>
                </select>
                <div className="rupee">
                  <BriefcaseBusiness size={19} style={{ color: "black" }} />
                  Job Type
                </div>
                <div className="jobType">
                  <div className="timeJob">
                    <input
                      type="checkbox"
                      name=""
                      id="Full Time"
                      style={{ accentColor: "#f5b501" }}
                      onChange={(e) => setJobType(e.target.id)}
                    />
                    <label className="label">Full Time</label>
                  </div>
                  <div className="timeJob">
                    <input
                      type="checkbox"
                      name=""
                      id="Part Time"
                      style={{ accentColor: "#f5b501" }}
                      onChange={(e) => setJobType(e.target.id)}
                    />
                    <label className="label">Part Time</label>
                  </div>
                  <div className="timeJob">
                    <input
                      type="checkbox"
                      name=""
                      id="Internship"
                      style={{ accentColor: "#f5b501" }}
                      onChange={(e) => setJobType(e.target.id)}
                    />
                    <label className="label">Internship</label>
                  </div>
                  <div className="timeJob">
                    <input
                      type="checkbox"
                      name=""
                      id="Contract"
                      style={{ accentColor: "#f5b501" }}
                      onChange={(e) => setJobType(e.target.id)}
                    />
                    <label className="label">Contract</label>
                  </div>
                </div>
                <div className="rupee">
                  <ChartNoAxesColumnIncreasing
                    size={19}
                    style={{ color: "black" }}
                  />{" "}
                  Experience
                </div>
                <select
                  className="dropdownCity"
                  onChange={(e) => setExperience(e.target.value)}
                  value={experience}
                >
                  <option value="Any Experience">Any Experience</option>
                  <option value="0-1 Years">0-1 Years</option>
                  <option value="2-3 Years">2-3 Years</option>
                  <option value="3-4 Years">3-4 Years</option>
                  <option value="4-5 Years">4-5 Years</option>
                  <option value="5 + Years">5 + Years</option>
                </select>

                <div className="rupee">
                  <IndianRupee size={19} style={{ color: "black" }} /> Salary
                  Range (LPA)
                </div>
                <div className="alignSalary">
                  <div>
                    <input
                      type="number"
                      placeholder="Min"
                      className="MinSalary"
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                    />{" "}
                  </div>{" "}
                  -{" "}
                  <div>
                    <input
                      type="number"
                      placeholder="Max"
                      className="MinSalary"
                    />
                  </div>
                </div>

                <div className="btns">
                  <button
                    className="btnReset"
                    onClick={() => {
                      setTitle("");
                      setExperience("");
                      setJobType("");
                      setLocation("Any Location");
                      setSalary(0);
                      setjobs([]);
                      setCurrentpage(0);
                    }}
                  >
                    {" "}
                    <RotateCcw />
                    Reset
                  </button>
                  <button className="btnSearch" onClick={JobData}>
                    <Search size={19} /> Search
                  </button>
                </div>
              </div>

              <div className="allResult">
                <div className="sByside">
                  {jobs.length == 0 && (
                    <>
                      <div
                        style={{
                          color: "#f5b501",
                          fontSize: "30px",
                          fontWeight: "bold",
                        }}
                      >
                        No Jobs with this information
                      </div>
                    </>
                  )}
                  {jobs.length > 0 && (
                    <div className="titleResult">
                      Showing {jobs.length} results for{" "}
                      <span style={{ color: "#f5b501" }}>{title}</span>
                      in <span style={{ color: "#f5b501" }}>"India"</span>{" "}
                    </div>
                  )}
                  <div className="TimeDivisionJob">
                    <div className="sort">Sort By: </div>
                    <select className="recentJobs">
                      <option>Most Recent</option>
                      <option>Last Week</option>
                      <option> Last Month</option>
                    </select>
                  </div>
                </div>
                {visiblejobs.map((job, Index) => (
                  <div className="Googlejob" key={Index}>
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${job.source}&sz=128`}
                      alt="loading..."
                      style={{
                        width: "50px",
                        height: "50px",
                        borderRadius: "40px",
                        marginTop: "28px",
                        marginRight: "10px",
                      }}
                    />
                    <div className="Software">
                      <div className="RoleName">{job.title}</div>
                      <div className="companyName">{job.company}</div>
                      <div className="joiningdetail">
                        <div className="iconAll">
                          {" "}
                          <MapPin size={13} /> {job.location}
                        </div>
                        <div className="iconAll">
                          {" "}
                          <BriefcaseBusiness size={13} />{" "}
                          {job.type === "" ? "Contract" : job.type}
                        </div>
                        <div className="iconAll">
                          <StarCheck size={13} />
                          0-2 Yrs
                        </div>
                      </div>
                      <div className="jobdescript">
                        {job.snippet?.length > 200
                          ? job.snippet.slice(9, 110) + "..."
                          : job.snippet}
                      </div>
                    </div>
                    <div>
                      <div
                        className="iconAll"
                        style={{
                          color: "#f5b501",
                          fontWeight: "600",
                          marginTop: "20px",
                          fontSize: "20px",
                          marginLeft: "70px",
                        }}
                      >
                        <IndianRupee size={13} />
                        12L - 20L
                      </div>
                      <div
                        style={{
                          color: "#5B7690",
                          fontWeight: "600",
                          margin: "10px",
                          marginLeft: "70px",
                        }}
                      >
                        Posted 1 Day ago
                      </div>
                      <div className="btnAlign">
                        <button
                          className="btnSave"
                          onClick={() =>
                            setSaved((prev) =>
                              prev.some((item) => item.id === job.id)
                                ? prev
                                : [...prev, job],
                            )
                          }
                        >
                          <Bookmark />
                          {saved.some((item) => item.id === job.id)
                            ? "Saved"
                            : "Save"}
                        </button>
                        
                        <button
                          className="btnApply"
//                           
  onClick={async () => {
    const success = await Appliedapplication(job);

    if (success) {
      setAppliedJobs(prev => [...prev, job.link.split("/").pop()]);
      window.open(job.link, "_blank");
    }
  }}

                        >
                           {appliedJobs.includes(job.link.split("/").pop())
    ? "Applied"
    : "ApplyNow"} <SquareArrowOutUpRight />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {/* // <div className="Googlejob">
              //   <img */}
                {/* //     src="https://play-lh.googleusercontent.com/mlWjVjxflQoYJHBBgDQ08FqT8i3KnDG__2RH8P-GWOKlEPAIo8TllTZo3HDQ3J5zlO6oAhc1FAv0Bf2on0wL8w=s256-rw"
              //     alt="loading..."
              //     style={{
              //       width: "50px",
              //       height: "50px",
              //       borderRadius: "40px",
              //       marginTop: "28px",
              //       marginRight: "10px",
              //     }}
              //   />
              //   <div className="Software">
              //     <div className="RoleName">Software Engineer</div>
              //     <div className="companyName">Google</div>
              //     <div className="joiningdetail">
              //       <div className="iconAll">
              //         {" "}
              //         <MapPin size={13} /> Bangalore, India
              //       </div>
              //       <div className="iconAll">
              //         {" "}
              //         <BriefcaseBusiness size={13} /> Full Time
              //       </div>
              //       <div className="iconAll">
              //         <StarCheck size={13} />
              //         0-2 Yrs
              //       </div>
              //     </div>
              //     <div className="jobdescript">
              //       Work on scalable systems and help build products used by
              //       billions..
              //     </div>
              //   </div>
              //   <div>
              //     <div
              //       className="iconAll"
              //       style={{
              //         color: "#f5b501",
              //         fontWeight: "600",
              //         marginTop: "20px",
              //         fontSize: "20px",
              //         marginLeft: "70px",
              //       }}
              //     >
              //       <IndianRupee size={13} />
              //       12L - 20L
              //     </div>
              //     <div
              //       style={{
              //         color: "#5B7690",
              //         fontWeight: "600",
              //         margin: "10px",
              //         marginLeft: "70px",
              //       }}
              //     >
              //       Posted 1 Day ago
              //     </div>
              //     <div className="btnAlign">
              //       <button className="btnSave">
              //         {" "}
              //         <Bookmark />
              //         Save
              //       </button>
              //       <button className="btnApply">
              //         Apply Now <SquareArrowOutUpRight />
              //       </button>
              //     </div>
              //   </div>
              // </div> */}
                <div className="AllAppli">
                  {jobs.length > 0 && (
                    <>
                      <div style={{ fontWeight: "bold" }}>
                        Showing {currentpage + 1} - {jobs.length / 2} of{" "}
                        {jobs.length} applications
                      </div>
                      <div>
                        <button
                          className="leftbtn"
                          onClick={() => setCurrentpage((prev) => prev - 1)}
                          disabled={currentpage === 0}
                        >
                          <ChevronLeft size={14} />
                        </button>
                        <span className="pageNo">{currentpage + 1}</span>
                        <button
                          className="rightbtn"
                          onClick={() => setCurrentpage((prev) => prev + 1)}
                          disabled={
                            (currentpage + 1) * jobsperpage >= jobs.length
                          }
                        >
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddApplication;
