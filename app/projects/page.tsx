export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Projects</h1>
        <p className="text-slate-600 mt-2">
          Manage and track your projects and their progress.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((project) => (
          <div key={project} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900">Project {project}</h3>
              <span className="text-sm text-green-600 font-medium">Active</span>
            </div>
            <p className="text-slate-600 text-sm mb-4">
              Description of project {project} and its main objectives.
            </p>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Progress: 65%</span>
              <span>Due: Dec 2024</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}