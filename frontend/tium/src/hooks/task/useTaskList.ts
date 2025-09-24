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
            text: item.task || `할 일 ${taskGroup.id}-${index + 1}`,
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
        contents: newTasks.map((task) => {
          const textValue =
            task.text && task.text.trim().length > 0 ? task.text : '-';
          return {
            checked: task.checked,
            task: textValue,
            comment: textValue,
          };
        }),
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

export const useTaskListManager = () => {
  const { showSuccess, showError } = useToast();

  const addTaskFromRecommendation = useCallback(
    async (cropId: number, plantingDate: string, newTaskText: string) => {
      const date = new Date();

      try {
        let existingContents: {
          checked: boolean;
          task: string;
          comment: string;
        }[] = [];

        try {
          const response = await getTaskList(cropId, date, plantingDate);
          if (response.success && response.content) {
            existingContents = response.content.content || [];
          }
        } catch (err) {
          if (isAxiosError(err) && err.response?.status === 404) {
            console.log('기존 할 일이 없어(404) 새 목록을 생성합니다.');
          } else {
            throw err;
          }
        }

        // 새로운 할 일 추가
        const newContent = {
          checked: false,
          task: newTaskText,
          comment: newTaskText,
        };
        const updatedContents = [...existingContents, newContent];

        const requestData: TaskRequest = {
          week: getWeekSincePlanted(plantingDate, date),
          contents: updatedContents,
        };

        // 기존 목록에 새 할 일을 더해 서버에 전송
        const upsertResponse = await postOrUpdateTasks(cropId, requestData);
        if (upsertResponse.success) {
          showSuccess('나의 할 일에 추가되었습니다.');
        } else {
          throw new Error(
            upsertResponse.message || '할 일 추가에 실패했습니다.'
          );
        }
      } catch (e) {
        showError('할 일 추가 중 오류가 발생했습니다.');
        console.error(e);
      }
    },
    [showSuccess, showError]
  );

  return { addTaskFromRecommendation };
};
