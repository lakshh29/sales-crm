import MyTable from "../table/table";

export default function Contact() {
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
    title:'Contact',
    tooltip:'Create Contact'
  }]

  return (
    <div className="space-y-6">
      <MyTable HeaderData={HeaderData} fetchData={fetchData} otherNames={otherNames}/>
    </div>
  );
}
