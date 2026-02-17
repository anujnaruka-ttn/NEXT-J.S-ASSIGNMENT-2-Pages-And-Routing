import employees from '@/data/about.json'
import { notFound } from 'next/navigation'

export default async function AboutEmployeePage({ params }) {

    const {employeeId} = await params;
    let _employeeId = Number(employeeId);
    const singleEmployeeData = employees.find(employee => employee.id === _employeeId);

    console.log(singleEmployeeData)
    if (!singleEmployeeData) notFound();

    return (
        <section className="w-full h-[80%] bg-[#36b752be] 
                            px-6 flex justify-center items-center 
                            border-2 rounded-md">

            <div className="w-[50%] h-[50%] bg-[#282429ee] 
                            flex flex-col justify-center items-center
                            text-white font-bold text-2xl 
                            rounded-sm gap-4">

                <h2>{singleEmployeeData.employeeName}</h2>
                <p>${singleEmployeeData.salary}</p>

            </div>

        </section>
    );
}
