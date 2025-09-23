package com.example.tium.weather.dto;

import java.util.List;

import com.fasterxml.jackson.dataformat.xml.annotation.JacksonXmlElementWrapper;
import com.fasterxml.jackson.dataformat.xml.annotation.JacksonXmlProperty;
import com.fasterxml.jackson.dataformat.xml.annotation.JacksonXmlRootElement;

@JacksonXmlRootElement(localName = "response")
public record KmaApiResponse(
	@JacksonXmlProperty(localName = "header")
	Header header,

	@JacksonXmlProperty(localName = "body")
	Body body
) {
	// 기존 코드와의 호환성을 위한 메서드
	public Response getResponse() {
		return new Response(this.header, this.body);
	}

	public record Header(
		@JacksonXmlProperty(localName = "resultCode")
		String resultCode,

		@JacksonXmlProperty(localName = "resultMsg")
		String resultMsg
	) {
	}

	public record Body(
		@JacksonXmlProperty(localName = "dataType")
		String dataType,

		@JacksonXmlProperty(localName = "items")
		Items items,

		@JacksonXmlProperty(localName = "numOfRows")
		Integer numOfRows,

		@JacksonXmlProperty(localName = "pageNo")
		Integer pageNo,

		@JacksonXmlProperty(localName = "totalCount")
		Integer totalCount
	) {
	}

	public record Items(
		@JacksonXmlElementWrapper(useWrapping = false)
		@JacksonXmlProperty(localName = "item")
		List<WeatherItem> item
	) {
	}

	public record Response(
		Header header,
		Body body
	) {

	}
}
