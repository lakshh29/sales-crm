import MyTable from "../table/table";

export default function Enquiry() {
  const HeaderData = [
    {
      firstName: "Company Name",
      secondName: "Contact Name",
      thirdName: "Email",
      fourthName: "Phone Number",
      fifthName: "Address",
    },
  ];

  const fetchData = [
    {
      firstName: "Tech Solutions Inc.",
      secondName: "John Doe",
      thirdName: "mail@gmail.com",
      fourthName: "+1234567890",
      fifthName: "123 Tech Lane, Silicon Valley, CA",
    },
    {
      firstName: "Innovatech Ltd.",
      secondName: "Jane Smith",
      thirdName: "jane@gmail.com",
      fourthName: "+0987654321",
        fifthName: "456 Innovation Drive, Tech City, NY",   
    },
    {
        firstName: "Future Tech Co.",
        secondName: "Alice Johnson",
        thirdName: "alice@gmail.com",
        fourthName: "+1122334455",
        fifthName: "789 Future Blvd, Tech Town, TX",
    }
  ];

  const otherNames=[{
    title:'Enquiry',
    tooltip:'Create Enquiry'
  }]

  const formFields=[
    { name: "companyName", label: "Company Name", type: "text" },
    { name: "contactName", label: "Contact Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "phoneNumber", label: "Phone Number", type: "tel" },
    { name: "address", label: "Address", type: "text" },
  ]

  return (
    <div className="space-y-6">
      <MyTable HeaderData={HeaderData} fetchData={fetchData} otherNames={otherNames}/>
    </div>
  );
}


// export default function ProjectsPage() {
//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold text-slate-900">Projects</h1>
//         <p className="text-slate-600 mt-2">
//           Manage and track your projects and their progress.
//         </p>
//       </div>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {[1, 2, 3, 4, 5, 6].map((project) => (
//           <div key={project} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
//             <div className="flex items-center justify-between mb-4">
//               <h3 className="text-lg font-semibold text-slate-900">Project {project}</h3>
//               <span className="text-sm text-green-600 font-medium">Active</span>
//             </div>
//             <p className="text-slate-600 text-sm mb-4">
//               Description of project {project} and its main objectives.
//             </p>
//             <div className="flex items-center justify-between text-sm text-slate-500">
//               <span>Progress: 65%</span>
//               <span>Due: Dec 2024</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }