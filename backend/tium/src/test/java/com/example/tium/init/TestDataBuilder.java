package com.example.tium.init;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.crop.entity.Crop;
import com.example.tium.crop.entity.CropRef;
import com.example.tium.diary.entity.Diary;
import com.example.tium.farm.entity.Farm;
import com.example.tium.recommend.entity.Survey;
import com.example.tium.task.entity.Task;
import com.example.tium.user.entity.Gender;
import com.example.tium.user.entity.User;

import jakarta.persistence.EntityManager;
import lombok.Builder;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class TestDataBuilder {

	private final EntityManager entityManager;

	// ========================= User 도메인 테스트 데이터 =========================
	@Transactional
	public UserTestData setupUserTestData() {
		User user1 = saveUser(createUser("user1@test.com", "농부김씨", 30, Gender.M));
		User user2 = saveUser(createUser("user2@test.com", "농부이씨", 25, Gender.F));
		User user3 = saveUser(createUser("user3@test.com", "농부박씨", 35, Gender.M));

		return UserTestData.builder()
			.users(List.of(user1, user2, user3))
			.mainUser(user1)
			.build();
	}

	// ========================= Farm 도메인 테스트 데이터 =========================

	@Transactional
	public FarmTestData setupFarmTestData() {
		User user = saveUser(createUser("farm-user@test.com", "농장주", 32, Gender.M));

		Farm mainFarm = saveFarm(createFarm(
			user, "메인농장", new BigDecimal("37.123456"),
			new BigDecimal("127.123456"), "서울특별시 강남구", true));

		Farm subFarm = saveFarm(createFarm(
			user, "보조농장", new BigDecimal("37.234567"),
			new BigDecimal("127.234567"), "경기도 성남시", false));

		return FarmTestData.builder()
			.user(user)
			.mainFarm(mainFarm)
			.subFarm(subFarm)
			.farms(List.of(mainFarm, subFarm))
			.build();
	}

	// ========================= Crop 도메인 테스트 데이터 =========================

	@Transactional
	public CropTestData setupCropTestData() {
		User user = saveUser(createUser("crop-user@test.com", "작물재배자", 28, Gender.F));
		Farm farm = saveFarm(createFarm(user, "작물농장",
			new BigDecimal("37.111111"), new BigDecimal("127.111111"),
			"서울특별시 서초구", true));

		CropRef lettuceCropRef = saveCropRef(createCropRef("상추", "엽채류", 60, 1, 2));
		CropRef tomatoCropRef = saveCropRef(createCropRef("토마토", "과채류", 120, 3, 3));

		Crop activeCrop = saveCrop(createCrop(farm, user, lettuceCropRef,
			"재배중", "테스트상추", LocalDate.now().minusDays(20), LocalDate.now().plusDays(40)));

		Crop harvestedCrop = saveCrop(createCrop(farm, user, tomatoCropRef,
			"수확완료", "테스트토마토", LocalDate.now().minusDays(90), LocalDate.now().minusDays(10)));

		return CropTestData.builder()
			.user(user)
			.farm(farm)
			.lettuceCropRef(lettuceCropRef)
			.tomatoCropRef(tomatoCropRef)
			.activeCrop(activeCrop)
			.harvestedCrop(harvestedCrop)
			.crops(List.of(activeCrop, harvestedCrop))
			.build();
	}

	// ========================= Diary 도메인 테스트 데이터 =========================

	@Transactional
	public DiaryTestData setupDiaryTestData() {
		User user = saveUser(createUser("diary-user@test.com", "일기작성자", 26, Gender.F));
		Farm farm = saveFarm(createFarm(user, "일기농장",
			new BigDecimal("37.222222"), new BigDecimal("127.222222"),
			"경기도 수원시", true));

		CropRef cropRef = saveCropRef(createCropRef("배추", "엽채류", 80, 2, 2));
		Crop crop = saveCrop(createCrop(farm, user, cropRef,
			"재배중", "테스트배추", LocalDate.now().minusDays(15), LocalDate.now().plusDays(65)));

		Diary diary1 = saveDiary(createDiary(crop, "파종 기록", "오늘 배추를 심었습니다.",
			"[\"http://test.com/image1.jpg\"]"));
		Diary diary2 = saveDiary(createDiary(crop, "성장 확인", "잘 자라고 있습니다.",
			"[]"));

		return DiaryTestData.builder()
			.user(user)
			.farm(farm)
			.cropRef(cropRef)
			.crop(crop)
			.diary1(diary1)
			.diary2(diary2)
			.diaries(List.of(diary1, diary2))
			.build();
	}

	// ========================= Task 도메인 테스트 데이터 =========================

	@Transactional
	public TaskTestData setupTaskTestData() {
		User user = saveUser(createUser("task-user@test.com", "작업관리자", 30, Gender.M));
		Farm farm = saveFarm(createFarm(user, "작업농장",
			new BigDecimal("37.333333"), new BigDecimal("127.333333"),
			"인천광역시 연수구", true));

		CropRef cropRef = saveCropRef(createCropRef("당근", "근채류", 90, 2, 1));
		Crop crop = saveCrop(createCrop(farm, user, cropRef,
			"재배중", "테스트당근", LocalDate.now().minusDays(10), LocalDate.now().plusDays(80)));

		Task task1 = saveTask(createTask(crop, 1, "씨앗 파종하기"));
		Task task2 = saveTask(createTask(crop, 2, "발아 확인하기"));
		Task task3 = saveTask(createTask(crop, 4, "솎아내기 작업"));
		Task task4 = saveTask(createTask(crop, 12, "수확하기"));

		return TaskTestData.builder()
			.user(user)
			.farm(farm)
			.cropRef(cropRef)
			.crop(crop)
			.tasks(List.of(task1, task2, task3, task4))
			.build();
	}

	// ========================= Survey 도메인 테스트 데이터 =========================

	@Transactional
	public SurveyTestData setupSurveyTestData() {
		CropRef cropRef1 = saveCropRef(createCropRef("양상추", "엽채류", 50, 1, 2));
		CropRef cropRef2 = saveCropRef(createCropRef("오이", "과채류", 100, 2, 3));

		Survey survey1 = saveSurvey(createSurvey(cropRef1, 6, 1L, 3L, 1, 1, 2));
		Survey survey2 = saveSurvey(createSurvey(cropRef2, 12, 2L, 1L, 3, 2, 3));

		return SurveyTestData.builder()
			.cropRef1(cropRef1)
			.cropRef2(cropRef2)
			.survey1(survey1)
			.survey2(survey2)
			.surveys(List.of(survey1, survey2))
			.build();
	}

	private User createUser(String email, String nickname, Integer age, Gender gender) {
		return User.builder()
			.email(email)
			.password("encodedPassword")
			.nickname(nickname)
			.age(age)
			.gender(gender)
			.address("테스트 주소")
			.build();
	}

	private Farm createFarm(User user, String nickname, BigDecimal lat, BigDecimal lng,
		String address, Boolean isMain) {
		return Farm.builder()
			.userId(user.getId())
			.user(user)
			.nickname(nickname)
			.latitude(lat)
			.longitude(lng)
			.address(address)
			.isMain(isMain)
			.startDate(LocalDate.now().minusDays(10))
			.endDate(LocalDate.now().plusDays(365))
			.build();
	}

	private CropRef createCropRef(String cropName, String category, Integer growthPeriod,
		Integer difficulty, Integer visitCycle) {
		return CropRef.builder()
			.cropName(cropName)
			.categories(1L) // 카테고리 ID (실제로는 CropCategory와 연관)
			.sowingTime("3월-9월")
			.growthPeriod(growthPeriod)
			.difficulty(difficulty)
			.visitCycle(visitCycle)
			.build();
	}

	private Crop createCrop(Farm farm, User user, CropRef cropRef, String status,
		String alias, LocalDate plantingDate, LocalDate harvestDate) {
		return Crop.builder()
			.farm(farm)
			.user(user)
			.cropRef(cropRef)
			.cropStatus(status)
			.cropAlias(alias)
			.plantingDate(plantingDate)
			.harvestDate(harvestDate)
			.build();
	}

	private Diary createDiary(Crop crop, String title, String content, String imageUrlJson) {
		return Diary.builder()
			.crop(crop)
			.title(title)
			.content(content)
			.imageUrlJson(imageUrlJson)
			.build();
	}

	private Task createTask(Crop crop, Integer week, String content) {
		return Task.builder()
			.crop(crop)
			.week(week)
			.content(content)
			.build();
	}

	private Survey createSurvey(CropRef cropRef, Integer cultivationPeriod, Long preferredTypes,
		Long nonPreferredTypes, Integer difficulty, Integer companionType,
		Integer visitFrequency) {
		return Survey.builder()
			.cropRef(cropRef)
			.cultivationPeriodMonths(cultivationPeriod)
			.preferredCropTypes(preferredTypes)
			.nonPreferredCropTypes(nonPreferredTypes)
			.difficultyLevel(difficulty)
			.companionType(companionType)
			.expectedVisitFrequencyPerWeek(visitFrequency)
			.build();
	}

	private User saveUser(User user) {
		entityManager.persist(user);
		entityManager.flush();
		return user;
	}

	private Farm saveFarm(Farm farm) {
		entityManager.persist(farm);
		entityManager.flush();
		return farm;
	}

	private CropRef saveCropRef(CropRef cropRef) {
		entityManager.persist(cropRef);
		entityManager.flush();
		return cropRef;
	}

	private Crop saveCrop(Crop crop) {
		entityManager.persist(crop);
		entityManager.flush();
		return crop;
	}

	private Diary saveDiary(Diary diary) {
		entityManager.persist(diary);
		entityManager.flush();
		return diary;
	}

	private Task saveTask(Task task) {
		entityManager.persist(task);
		entityManager.flush();
		return task;
	}

	private Survey saveSurvey(Survey survey) {
		entityManager.persist(survey);
		entityManager.flush();
		return survey;
	}

	@Builder
	@Getter
	public static class UserTestData {
		private List<User> users;
		private User mainUser;
	}

	@Builder
	@Getter
	public static class FarmTestData {
		private User user;
		private Farm mainFarm;
		private Farm subFarm;
		private List<Farm> farms;
	}

	@Builder
	@Getter
	public static class CropTestData {
		private User user;
		private Farm farm;
		private CropRef lettuceCropRef;
		private CropRef tomatoCropRef;
		private Crop activeCrop;
		private Crop harvestedCrop;
		private List<Crop> crops;
	}

	@Builder
	@Getter
	public static class DiaryTestData {
		private User user;
		private Farm farm;
		private CropRef cropRef;
		private Crop crop;
		private Diary diary1;
		private Diary diary2;
		private List<Diary> diaries;
	}

	@Builder
	@Getter
	public static class TaskTestData {
		private User user;
		private Farm farm;
		private CropRef cropRef;
		private Crop crop;
		private List<Task> tasks;
	}

	@Builder
	@Getter
	public static class SurveyTestData {
		private CropRef cropRef1;
		private CropRef cropRef2;
		private Survey survey1;
		private Survey survey2;
		private List<Survey> surveys;
	}
}
