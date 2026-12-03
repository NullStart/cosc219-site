Fetch and 404

When the server returns a 404, fetch does not automatically reject the request. Therefore, we must check response.ok and throw an error.

.text() vs .html()

.text() displays the content in plain text form, while .html() parses the content into HTML. There may be security risks when displaying server data using .html().

AI Used
I used ChatGPT to help me identify the error. Finally, I found that the name in the withState section was incorrect.