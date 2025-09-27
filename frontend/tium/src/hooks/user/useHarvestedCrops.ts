import { useEffect, useMemo, useState } from 'react';
import type { CropDetailData, UICropCardData } from '../../types/crops';
import { getMyHarvestedCrops } from '../../api/userService';
import { useCropRefStore } from '../../store/useCropRefStore';
import garlicImage from '../../assets/crops/garlic.jpg';

type UIHarvestedCard = UICropCardData;

export const useHarvestedCrops = () => {
  const [raw, setRaw] = useState<CropDetailData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const {
    cropRefs,
    isLoaded: isRefLoaded,
    isLoading: isRefLoading,
    loadCropRefs,
  } = useCropRefStore();

  useEffect(() => {
    if (!isRefLoaded && !isRefLoading) {
      void loadCropRefs();
    }
  }, [isRefLoaded, isRefLoading, loadCropRefs]);

  const refIdToImageUrl = useMemo(() => {
    const map = new Map<number, string>();
    for (const ref of cropRefs) {
      if (
        ref &&
        typeof ref.id === 'number' &&
        typeof (ref as any).imageUrl === 'string'
      ) {
        map.set(ref.id, (ref as any).imageUrl as string);
      }
    }
    return map;
  }, [cropRefs]);

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const res = await getMyHarvestedCrops();
        if (mounted) {
          if (res.success) {
            setRaw(Array.isArray(res.content) ? res.content : []);
          } else {
            setError(res.message || '수확한 작물을 불러오지 못했습니다.');
          }
        }
      } catch {
        if (mounted) setError('수확한 작물을 불러오지 못했습니다.');
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    fetchData();
    return () => {
      mounted = false;
    };
  }, []);

  // 수확일 내림차순 정렬
  const uiItems: UIHarvestedCard[] = useMemo(() => {
    const items = raw.map(
      (c) =>
        ({
          id: c.id,
          name: c.cropAlias || c.cropName || `작물 #${c.id}`,
          imageSrc: refIdToImageUrl.get(c.cropRefId) || garlicImage,
          plantedDate: c.plantingDate,
          progress: 100,
        }) as UIHarvestedCard
    );

    items.sort((a, b) => {
      const da = raw.find((r) => r.id === a.id)?.harvestDate || '';
      const db = raw.find((r) => r.id === b.id)?.harvestDate || '';
      return db.localeCompare(da);
    });

    return items;
  }, [raw, refIdToImageUrl]);

  return { raw, uiItems, isLoading, error };
};
