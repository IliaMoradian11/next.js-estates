import {
  createdSuccessfully,
  notSignedIn,
  successfullyGet,
  unProcessableEntity,
} from "@/constants/responses";
import SupportMessage from "@/models/SupportMessage";
import { checkIsSignedIn } from "@/utils/api";

function changeMessages(messages) {
  return messages.map((i) => {
    const toReturnObject = {
      isThisUser: false,
      text: i.text,
      createdAt: i.createdAt,
      _id: i._id,
    };

    i.supportAgent
      ? (toReturnObject.isThisUser = false)
      : (toReturnObject.isThisUser = true);

    return toReturnObject;
  });
}

export async function GET(req) {
  const usersEmail = await checkIsSignedIn();
  const chatEmail = req.cookies.get("chat-email")?.value;

  if (usersEmail || chatEmail) {
    const messages = await SupportMessage.find({
      user: usersEmail || chatEmail,
    });
    const changedMessages = changeMessages(messages);
    return successfullyGet(changedMessages);
  } else {
    return notSignedIn();
  }
}

export async function POST(req) {
  const { text } = await req.json();
  const usersEmail = await checkIsSignedIn();
  const chatEmail = req.cookies.get("chat-email")?.value;

  if (!text) return unProcessableEntity("حداقل یک حرف وارد کنید");

  if (usersEmail || chatEmail) {
    await SupportMessage.create({
      text,
      user: usersEmail || chatEmail,
      supportAgent: null,
    });
    return createdSuccessfully();
  } else {
    return notSignedIn();
  }
}
