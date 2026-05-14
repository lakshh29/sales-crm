import Table from "../table/table";

export default function HelpPage() {
  const HeaderData = [
    {
      firstName: "Company Name",
      secondName: "Contact Name",
      thirdName: "Email",
      fourthName: "Phone Number",
    },
  ];

  const fetchData = [
    {
      firstName: "Tech Solutions Inc.",
      secondName: "John Doe",
      thirdName: "mail@gmail.com",
      fourthName: "+1234567890",
    },
  ];
  
   const otherNames=[{
    title:'Account',
    tooltip:'Create Account'
  }]

  return (
    <div className="space-y-6">
      <Table HeaderData={HeaderData} fetchData={fetchData} otherNames={otherNames}/>
    </div>
  );
}
