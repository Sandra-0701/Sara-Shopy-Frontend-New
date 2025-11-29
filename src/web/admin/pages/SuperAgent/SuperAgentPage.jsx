import SuperAgentTable from "./SuperAgentTable";
import AgentTable from "./SuperAgentTable";


export default function SuperAgentPage() {

    return(
        <div className="p-2 relative">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-black">Super Agents</h2>
            </div>
            <SuperAgentTable/>
        </div>
    );
}