package com.example.tium.weather.dto;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.dataformat.xml.annotation.JacksonXmlProperty;

public record WeatherItem(
	@JacksonXmlProperty(localName = "baseDate")
	String baseDate,

	@JacksonXmlProperty(localName = "baseTime")
	String baseTime,

	@JacksonXmlProperty(localName = "category")
	String category,

	@JacksonXmlProperty(localName = "fcstDate")
	String fcstDate,

	@JacksonXmlProperty(localName = "fcstTime")
	String fcstTime,

	@JacksonXmlProperty(localName = "fcstValue")
	String fcstValue,

	@JacksonXmlProperty(localName = "nx")
	int nx,

	@JacksonXmlProperty(localName = "ny")
	int ny
) {
	@JsonCreator
	public WeatherItem(
		@JsonProperty("baseDate") String baseDate,
		@JsonProperty("baseTime") String baseTime,
		@JsonProperty("category") String category,
		@JsonProperty("fcstDate") String fcstDate,
		@JsonProperty("fcstTime") String fcstTime,
		@JsonProperty("fcstValue") String fcstValue,
		@JsonProperty("nx") int nx,
		@JsonProperty("ny") int ny
	) {
		this.baseDate = baseDate;
		this.baseTime = baseTime;
		this.category = category;
		this.fcstDate = fcstDate;
		this.fcstTime = fcstTime;
		this.fcstValue = fcstValue;
		this.nx = nx;
		this.ny = ny;
	}
}
