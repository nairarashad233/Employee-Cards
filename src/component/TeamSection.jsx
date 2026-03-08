import TeamCard from "./TeamCard";
function TeamSection() {
  const teamMembers = [
    {
      name: "John Smith",
      role: "UI Designer",
      image: "https://www.corporatephotographylondon.com/wp-content/uploads/2019/11/HKstrategies-755-1-1024x683.jpg"
    },
    {
      name: "Emma Johnson",
      role: "Frontend Developer",
      image: "https://www.corporatephotographylondon.com/wp-content/uploads/2019/11/Option-3-1024x683.jpg"
    },
    {
      name: "Michael Brown",
      role: "Backend Developer",
      image: "https://www.corporatephotographylondon.com/wp-content/uploads/2019/11/HKstrategies-1029-1024x683.jpg"
    },
    {
      name: "Sophia Wilson",
      role: "Project Manager",
      image: "https://www.corporatephotographylondon.com/wp-content/uploads/2019/11/HKstrategies-1713-1024x683.jpg"
    }
  ];
  return (
    <section className="team-section">
      <p className="small-title">MEET OUR TEAM</p>
      <h2>Our Creative Team</h2>
      <p className="description">
        Our team consists of creative and talented people who work together
        to build amazing projects.
      </p>

      <div className="team-container">
        {teamMembers.map((member, index) => (
          <TeamCard
            key={index}
            name={member.name}
            role={member.role}
            image={member.image}
          />
        ))}
      </div>
    </section>
  );
}
export default TeamSection;
