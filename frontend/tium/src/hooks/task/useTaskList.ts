import { useState, useEffect } from 'react';
import { getTaskList } from '../../api/taskService';
import type { TaskItem as ApiTaskItem, UITask } from '../../types/task';

/**
 * 특정 작물의 할 일 목록을 가져오는 커스텀 훅
 * @param cropId 작물 ID
 */
export const useTaskList = (cropId: number | undefined, date: Date) => {
  const [tasks, setTasks] = useState<UITask[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // cropId가 유효하지 않으면 API를 호출하지 않음
    if (!cropId) {
      setIsLoading(false);
      return;
    }

    const fetchTasks = async () => {
      try {
        setIsLoading(true);
        const response = await getTaskList(cropId, date);

        if (response.isSuccess) {
          // API 응답 데이터를 UI에서 사용하기 좋은 형태로 가공 (매우 중요!)
          const transformedTasks = response.content.flatMap(
            (task: ApiTaskItem) => {
              // contents는 JSON 문자열이므로 JSON.parse()로 실제 객체로 변환
              const parsedContents = JSON.parse(task.contents);
              // "contents" 키 안의 배열을 TodoItem 형태로 변환
              return parsedContents.contents.map(
                (item: { checked: boolean; text: string }, index: number) => ({
                  id: `${task.id}-${index}`, // 고유 ID 생성
                  text: item.text || `할 일 ${task.id}-${index + 1}`, // text가 비어있을 경우 대비
                  completed: item.checked,
                })
              );
            }
          );
          setTasks(transformedTasks);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError('할 일 목록을 불러오는 데 실패했습니다.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, [cropId, date]);

  return { tasks, isLoading, error };
};
