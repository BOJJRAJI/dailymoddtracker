In this project let's build an **Daily Mood Tracker Application** by applying the concepts we have learned till now. This project allows you to practice the concepts and techniques learned till React Course and apply them in a concrete project.

You will demonstrate your skills by creating an app that will fetch data from an internal server using a component, routing concepts, authentication and authorization, and adding responsiveness to the website

This is an individual assessment. All work must be your own. You can request for the feedback after your project submission in the discussions.

### Prerequisites

#### UI Prerequisites

<details>
<summary>Click to view</summary>

- What is Figma?
  - Figma is a vector graphics editor and prototyping tool which is primarily web-based. You can check more info on the <a href="https://www.figma.com/" target="_blank">website</a>
- Create a Free account in Figma.
  - Kindly follow the instructions as shown in <a href="https://www.youtube.com/watch?v=hrHL2VLMl7g&t=37s" target="_blank">this</a> video to create a free Figma account. Watch the video upto **00:50**
- How to Check CSS in Figma?
  - Kindly follow the instructions as shown in <a href="https://www.youtube.com/watch?v=B242nuM3y2s" target="_blank">this</a> video to check CSS in a Figma screen. Watch the video upto **02:45**.
- Export Images in Figma screen

  - Kindly follow the instructions as shown in <a href="https://www.youtube.com/watch?v=NpzL1MONwaw" target="_blank">this</a> video to export images from a Figma screen.
  - Click on the Export button to get Export options as shown in the below image.

  <div style="text-align:center;margin:10px 0px 0px 45px;width:200px;">
    <img src="https://assets.ccbp.in/frontend/react-js/figma-export-option.png" />
  </div>

- Upload your exported images from Figma to Cloudinary and get image URLs from Cloudinary. Refer <a href="https://learning.ccbp.in/projects/course?c_id=fe4c935d-3ad5-4bb8-a1a5-9b045ae70010&s_id=2f72d6fe-09a7-4c0a-b0db-196740c853a0&t_id=6535e48d-fb4e-45c4-9654-3da423c79e26" target="_blank">this</a> session for better understanding.

</details>

#### Design Files

<details>
<summary>Click to view</summary>

- You can check the **Design Files** for different devices <a href="https://www.figma.com/file/jVLTUaosvGC06wdUeGh6HD/React_JS-Exams?type=design&node-id=2421-16369&mode=design&t=OdbsXjT8f6wH409K-0" target="_blank">here</a>.

</details>

### Set Up Instructions

<details>
<summary>Click to view</summary>

- Download dependencies by running `npm install`
- Start up the app using `npm start`
</details>

### Completion Instructions

<details>
<summary>Functionality to be added</summary>
<br/>
The app must have the following functionalities

- **Login Route**

  - When an invalid credentials are provided and the **Login** button is clicked, then the respective error message received from the response should be displayed
  - When a valid credentials are provided and the **Login** button is clicked, then the page should be navigated to the Home Route
  - When an _unauthenticated_ user tries to access the Home Route, and Charts Route, then the page should be navigated to Login Route
  - When an _authenticated_ user tries to access the Home Route, and Charts Route, then the page should be navigated to the respective route
  - When an _authenticated_ user tries to access the Login Route, then the page should be navigated to the Home Route
  - When the **Show Password** checkbox is checked, then the password should be shown
  - When the **Show Password** checkbox is unchecked, then the password should be masked

- **Home Route**

  - When an authenticated user opens the Home Route,
    - A calendar view is displayed as shown in the Figma, with the ability to view and select days across different months, from January to December.
    - It's a leap year calender.
    - The mood emojis are `Very Happy`, `Happy`, `Neutral`, `Sad`, and `Very Sad` each represented by a corresponding emoji.
    - The `Very Happy` emoji should be displayed as active emoji.
    - The `Very Happy` emoji name and `sun` day should be selected as options by default.
    - When any emoji item in the emojis list is clicked, then the respective emoji should be displayed as active emoji.
    - When any date item in the dates list is clicked,
      - The active emoji should be displayed in the respective date item as shown in the Figma.
      - If the date item is already having another emoji, then the respective emoji will be replaced with the active emoji.
      - If the same active emoji is already displayed in the respective date item then the active emoji will be removed from the date item.
    - Navigating to the next month, interacting with the dates, and then returning to the previous month will preserve and display the emoji selections previously made.
    - When the option is updated in the **Emoji names** or **Days** filter
      - The filter count should be updated according to the number of selected emoji images on the selected day.
    - The filter count is responsive to the month selected:
      - Engaging with dates in 'January' will adjust the filter count based on the interactions, while switching to 'February' will reset the count to zero.
      - Upon returning to 'January' the filter count will revert to the last updated state, reflecting the previous interactions.

**Charts Route**

- When the **Chart** button in the Header is clicked, then the **Charts** view should be displayed as shown in the Figma.
- Emoji cards within the Charts view should aggregate and display the sum of the selected mood emojis.

</details>

### Important Note

<details>
<summary>Click to view</summary>

<br/>

**The following instructions are required for the tests to pass**

- For Mini Projects, You have to use HTML elements to style the React Components. Usage of `styled-components` (CSS in JS) to style React components are not supported in Mini Projects. Test cases won't be passed, if you use styled components.
- Refer to the below Example for the usage of `data-testid` in the HTML elements

  - Example: `<div data-testid="questionItem" className="question-item"/>`

- **Routes**

  - `Login` Route should consist of `/login` in the URL path
  - `Home` Route should consist of `/` in the URL path
  - `Charts` Route should consist of `/charts` in the URL path

- **Home Route**

  - The emoji image will be displayed in the emoji items should have alt attribute value as the value of the key `emojiName` from the **emojisList** provided.
  - When any date item in the dates list is clicked, then the active emoji should be displayed in the respective date item. The emoji image which is displayed in the date items should have alt attribute value as the value of the key `date` from the **initialDatesList** provided.
  - Kindly follow the details as shown in figma.
  - The Next icon button which is used to display the next month should contain the test id with value as `next-button`.
  - The Previous icon button which is used to display the previous month should contain the test id with value as `previous-button`.

</details>

### Resources

<details>
<summary>Image URLs</summary>

- [https://assets.ccbp.in/frontend/react-js/nxt-slides/monthly-emojis-bg.png](https://assets.ccbp.in/frontend/react-js/nxt-slides/monthly-emojis-bg.png) **background image**

</details>

<details>
<summary>Colors</summary>

<br/>

<div style="background-color: #1c1a28; width: 150px; padding: 10px; color: white">Hex: #1c1a28</div>
<div style="background-color: #ffbe38; width: 150px; padding: 10px; color: black">Hex: #ffbe38</div>
<div style="background-color: #ffffff; width: 150px; padding: 10px; color: black">Hex: #ffffff</div>
<div style="background-color: #42404d; width: 150px; padding: 10px; color: white">Hex: #42404d</div>
<div style="background-color: #4e5d72; width: 150px; padding: 10px; color: white">Hex: #4e5d72</div>
<div style="background-color: #cbd5e1; width: 150px; padding: 10px; color: black">Hex: #cbd5e1</div>
<div style="background-color: #343243; width: 150px; padding: 10px; color: white">Hex: #343243</div>

</details>

<details>
<summary>Font-families</summary>

- Roboto

</details>

> ### _Things to Keep in Mind_
>
> - All components you implement should go in the `src/components` directory.
> - Don't change the component folder names as those are the files being imported into the tests.
> - **Do not remove the pre-filled code**
> - Want to quickly review some of the concepts you’ve been learning? Take a look at the Cheat Sheets.
