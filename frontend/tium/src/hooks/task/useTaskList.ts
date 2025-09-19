import { useState, useEffect, useCallback } from 'react';
import { getTaskList, postOrUpdateTasks } from '../../api/taskService';
import type { UITask, TaskRequest } from '../../types/task';
import { getWeekSincePlanted } from '../../utils/cropUtils';
import { useToast } from '../common/useToast';
import { isAxiosError } from 'axios';

/**
 * 특정 작물의 할 일 목록을 가져오는 커스텀 훅
 * @param cropId 작물 ID
 * @param date 현재 날짜
 * @param plantingDate 심은 날짜
 */
export const useTaskList = (
  cropId: number | undefined,
  date: Date,
  plantingDate: string | undefined
) => {
  const { showError } = useToast();
  const [tasks, setTasks] = useState<UITask[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    if (!cropId || !plantingDate) {
      setIsLoading(false);
      return;
    }

    const fetchTasks = async () => {
      try {
        setIsLoading(true);
        const response = await getTaskList(cropId, date, plantingDate);

        if (response.success) {
          const taskGroup = response.content;

          const transformedTasks = taskGroup.content.map((item, index) => ({
            id: `${taskGroup.id}-${index}`,
            text: item.text || `할 일 ${taskGroup.id}-${index + 1}`,
            checked: item.checked,
          }));
          setTasks(transformedTasks);
        } else {
          setError(response.message);
        }
      } catch (err) {
        if (isAxiosError(err) && err.response?.status === 404) {
          setTasks([]);
        } else {
          setError('할 일 목록을 불러오는 데 실패했습니다.');
          console.error(err);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, [cropId, date, plantingDate]);

  // 변경된 목록을 서버에 저장하는 내부 함수
  const saveChangesToApi = useCallback(
    async (newTasks: UITask[]) => {
      if (!cropId || !plantingDate) return;

      const requestData: TaskRequest = {
        week: getWeekSincePlanted(plantingDate, date),
        contents: newTasks.map((task) => ({
          checked: task.checked,
          text: task.text,
        })),
      };

      try {
        await postOrUpdateTasks(cropId, requestData);
      } catch (e) {
        showError('변경사항 저장에 실패했습니다.');
        setTasks(tasks); // 롤백
      }
    },
    [cropId, date, plantingDate, showError, tasks]
  );

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const toggleTask = useCallback(
    (taskId: UITask['id']) => {
      const newTasks = tasks.map((task) =>
        task.id === taskId ? { ...task, checked: !task.checked } : task
      );
      newTasks.sort((a, b) => Number(a.checked) - Number(b.checked));
      setTasks(newTasks);
      saveChangesToApi(newTasks);
    },
    [tasks, saveChangesToApi]
  );

  const updateTaskText = useCallback(
    (taskId: UITask['id'], text: string) => {
      const newTasks = tasks.map((task) =>
        task.id === taskId ? { ...task, text } : task
      );
      setTasks(newTasks);
      saveChangesToApi(newTasks);
    },
    [tasks, saveChangesToApi]
  );

  const addTask = useCallback(() => {
    const newTaskId = `new-${Date.now()}`;
    const newTask: UITask = {
      id: newTaskId,
      text: '',
      checked: false,
    };
    const newTasks = [...tasks, newTask];
    setTasks(newTasks);
    return newTaskId;
  }, [tasks, saveChangesToApi]);

  // deleteTask 함수
  const deleteTask = useCallback(
    (taskId: UITask['id']) => {
      const newTasks = tasks.filter((task) => task.id !== taskId);
      setTasks(newTasks);
      saveChangesToApi(newTasks);
    },
    [tasks, saveChangesToApi]
  );

  return {
    tasks,
    isLoading,
    error,
    toggleTask,
    addTask,
    updateTaskText,
    deleteTask,
    refetch: fetchTasks,
  };
};
