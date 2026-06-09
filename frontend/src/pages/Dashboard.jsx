import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { dashboardStyles } from "../assets/dummystyle";
import { useNavigate } from "react-router-dom";
import { LucideFilePlus, LucideTrash2 } from "lucide-react";
import axios from "axios";
import axiosInstance from "../utils/axioInstance";
import { API_PATHS } from "../utils/apipath";
import { ResumeSummaryCard } from "../components/Cards";
import toast from 'react-hot-toast'
import moment from 'moment'
import Modal from "../components/Modal";
import CreateResumeForm from "../components/CreateResumeForm";

const Dashboard = () => {
  const navigate = useNavigate();
  const [openCreateModel, setOpenCreateModel] = useState(false);
  const [allResume, setAllResume] = useState([]);
  const [loading, setLoading] = useState(true)
  const [resumeToDelete, setResumeToDelete] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

//   [PASTE FROM YT]

const calculateCompletion = (resume) => {
    let completedFields = 0;
    let totalFields = 0;

    // Profile Info
    totalFields += 3;
    if (resume.profileInfo?.fullName) completedFields++;
    if (resume.profileInfo?.designation) completedFields++;
    if (resume.profileInfo?.summary) completedFields++;

    // Contact Info
    totalFields += 2;
    if (resume.contactInfo?.email) completedFields++;
    if (resume.contactInfo?.phone) completedFields++;

    // Work Experience
    resume.workExperience?.forEach(exp => {
      totalFields += 5;
      if (exp.company) completedFields++;
      if (exp.role) completedFields++;
      if (exp.startDate) completedFields++;
      if (exp.endDate) completedFields++;
      if (exp.description) completedFields++;
    });

    // Education
    resume.education?.forEach(edu => {
      totalFields += 4;
      if (edu.degree) completedFields++;
      if (edu.institution) completedFields++;
      if (edu.startDate) completedFields++;
      if (edu.endDate) completedFields++;
    });

    // Skills
    resume.skills?.forEach(skill => {
      totalFields += 2;
      if (skill.name) completedFields++;
      if (skill.progress > 0) completedFields++;
    });

    // Projects
    resume.projects?.forEach(project => {
      totalFields += 4;
      if (project.title) completedFields++;
      if (project.description) completedFields++;
      if (project.github) completedFields++;
      if (project.liveDemo) completedFields++;
    });

    // Certifications
    resume.certifications?.forEach(cert => {
      totalFields += 3;
      if (cert.title) completedFields++;
      if (cert.issuer) completedFields++;
      if (cert.year) completedFields++;
    });

    // Languages
    resume.languages?.forEach(lang => {
      totalFields += 2;
      if (lang.name) completedFields++;
      if (lang.progress > 0) completedFields++;
    });

    // Interests
    totalFields += (resume.interests?.length || 0);
    completedFields += (resume.interests?.filter(i => i?.trim() !== "")?.length || 0);

    return Math.round((completedFields / totalFields) * 100);
  };

//   [YHA TK PURA PASTE KIYA HAI ]


const fetchAllResumes = async ()=>{
    try {
        setLoading(true)
        const response = await axiosInstance.get(API_PATHS.RESUME.GET_ALL)
        // ADD COMPLETEION PERCENTAGE TO ALL RESUMES 
        const resumeWithCompletion = response.data.map(resume => ({
            ...resume,  
            completion: calculateCompletion(resume)
        }))
        setAllResume(resumeWithCompletion)
    } catch (error) {
        console.error('Error Fetching resumes:', error)
    }
    finally {
        setLoading(false)
    }
}

useEffect(()=>{
    fetchAllResumes();
},[])


const handleDeleteResume = async ()=>{
    if(!resumeToDelete) return
    try { 
        await axiosInstance.delete(API_PATHS.RESUME.DELETE(resumeToDelete))
        toast.success('Resume deleted successfully')
        await fetchAllResumes()
    } catch (error) {
        console.error('Error deleting resume:',error)
        toast.error('failed to delete resume')
    }
    finally {
        setResumeToDelete(null)
        setShowDeleteConfirm(false)
    }
}

const handleDeleteClick = (id) => {
    setResumeToDelete(id);
    setShowDeleteConfirm(true)
}

  return (
    <DashboardLayout>
      <div className={dashboardStyles.container}>
        <div className={dashboardStyles.headerWrapper}>
          <div>
            <h1 className={dashboardStyles.headerTitle}>My Resume </h1>
            <p className={dashboardStyles.headerSubtitle}>
              {allResume.length > 0
                ? `You have ${allResume.length} resumes ${
                    allResume.length !== 1 ? `s` : ""
                  }`
                : "Start building your professional resume "}
            </p>
          </div>

          <div className="flex gap-4 ">
            <button
              className={dashboardStyles.createButton}
              onClick={() => setOpenCreateModel(true)}
            >
              <div className={dashboardStyles.createButtonOverlay}></div>
              <span className={dashboardStyles.createButtonContent}>
                Create Now
                <LucideFilePlus className="group-hover:translate-x-1 transition-transform" size={18} />
              </span>
            </button>
          </div>
        </div>

                  {/* LOADING STATE */}
        
        {loading && (
            <div className={dashboardStyles.spinnerWrapper} >
                <div className={dashboardStyles.spinner} ></div>
            </div>
        )}
        {/* EMPTY STATE */}
        {!loading && allResume.length === 0 && (
            <div className={dashboardStyles.emptyStateWrapper} >
                <div className={dashboardStyles.emptyIconWrapper} >
                    <LucideFilePlus size={32} className='text-violet-600'/>
                </div>
                <h3 className={dashboardStyles.emptyTitle} >No Resumes Yet</h3>
                <p className={dashboardStyles.emptyText} >
                    You haven't created any resumes yet. Start building your professional resume to land your dream job.
                </p>
                <button className={dashboardStyles.createButton} onClick={()=>setOpenCreateModel(true)} >
                    <div className={dashboardStyles.createButtonOverlay} ></div>
                    <span className={dashboardStyles.createButtonContent} >Create Your First Resume
                        <LucideFilePlus className="group-hover:translate-x-1 transition-transform" size={20} />
                    </span>
                </button>
            </div>
        )}

        {/* GRID VIEW */}
        {!loading && allResume.length > 0 && (
            <div className={dashboardStyles.grid} >
                <div className={dashboardStyles.newResumeCard} onClick={()=>setOpenCreateModel(true)} >
                    <div className={dashboardStyles.newResumeIcon} >
                        <LucideFilePlus size={32} className="text-white" />
                    </div>
                    <h3 className={dashboardStyles.newResumeTitle} >Create New Resume</h3>
                    <p className={dashboardStyles.newResumeText} >Start bilding your career</p>
                </div>
                {allResume.map((resume)=> (
                    <ResumeSummaryCard key={resume._id} imgUrl={resume.thumbnailLink} title={resume.title} createdAt={resume.createdAt} updatedAt={resume.updatedAt}
                    onSelect={()=> navigate(`/resume/${resume._id}`)}
                    onDelete={()=>handleDeleteClick(resume._id)}
                    completion={resume.completion || 0}
                    isPremium={resume.isPremium}
                    isNew={moment().diff(moment(resume.createdAt), 'days') < 7}
                    />
                ))}
            </div>
        )}

      </div>

{/* CREATE MODAL */}

<Modal isOpen={openCreateModel} onClose={()=>setOpenCreateModel(false)}
hideHeader maxWidth='max-w-2xl'>
  <div className='p-6' >
        <div className={dashboardStyles.modalHeader} >
          <h3 className={dashboardStyles.modalTitle} >Create New Resume</h3>
          <button onClick={()=>setOpenCreateModel(false)} className={dashboardStyles.modalCloseButton} >
            X
          </button>
        </div>
        <CreateResumeForm onSuccess={()=>{
          setOpenCreateModel(false);
          fetchAllResumes();
        }} />
  </div>
</Modal>

{/* DELETION OF THE MODAL */}
<Modal isOpen={showDeleteConfirm} onClose={()=> setShowDeleteConfirm(false)} title='Confirm Deletion'
showActionBtn actionBtnText='Delete' actionBtnClassName = 'bg-red-600 hover:bg-red-700' onActionClick={handleDeleteResume}>
  <div className="p-4" >
    <div className="flex flex-col items-center text-center" >
      <div className={dashboardStyles.deleteIconWrapper} >
        <LucideTrash2 className="text-orange-600" size={24} />
      </div>
      <h3 className={dashboardStyles.deleteTitle} >Delete Resume?</h3>
      <p className={dashboardStyles.deleteText} >
        Are you sure you want to delete this resume? This action cannot be undone.
      </p>
    </div>
  </div>
</Modal>
    </DashboardLayout>
  );
};

export default Dashboard;
