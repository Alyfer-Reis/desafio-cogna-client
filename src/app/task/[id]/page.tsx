import { TaskForm } from "@/src/components/TaskForm";
import { Task } from "@/src/types/task";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";


async function getTaskById(id: string): Promise<Task | null> {
  const cookiesList = await cookies();

  const res = await fetch(`http://localhost:3333/tasks/${id}`, {
    cache: 'no-store',
    
    headers: {
      cookie: cookiesList.toString(),
    },
  });
  console.log(res);
  if (res.status === 401) throw new Error('UNAUTHORIZED');
  if (!res.ok) throw new Error('FETCH_ERROR');

  return res.json();
}

export default async function EditTaskPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let task: Task | null = null;

  try {
    task = await getTaskById(id);
  } catch {
    return notFound();
  }

  return <TaskForm taskToEdit={task} />;
}