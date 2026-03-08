from fastapi import FastAPI, Form, UploadFile, File, Request, Response, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi
from openai import OpenAI
import re, os
from pydub import AudioSegment
from multilingual_pdf2text.pdf2text import PDF2Text
from multilingual_pdf2text.models.document_model.document import Document
from starlette.responses import JSONResponse
import traceback
from bson import ObjectId
# from tortoise.api import TextToSpeech
# from tortoise.utils.audio import load_voice
# import torchaudio
import requests
import http.client
from io import BytesIO
import base64
import cloudinary.uploader
import time
          
cloudinary.config( 
  cloud_name = "delapnfae", 
  api_key = "462388885178881", 
  api_secret = "7aS7aozkXPPOjSwApS_TECBsW2s" 
)

app= FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

api_key = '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'

bot_client = OpenAI(api_key=api_key)

# tts = TextToSpeech(kv_cache=True)

leonardo_api = "97c0603d-6847-44ca-872c-2938ef572fda"

uri = "mongodb://ayeshaamjad016:qissasuna123@ac-ptepmkf-shard-00-00.41fydjp.mongodb.net:27017,ac-ptepmkf-shard-00-01.41fydjp.mongodb.net:27017,ac-ptepmkf-shard-00-02.41fydjp.mongodb.net:27017/?ssl=true&replicaSet=atlas-kstfnj-shard-0&authSource=admin&retryWrites=true&w=majority"
# Create a new client and connect to the server
client = MongoClient(uri, server_api=ServerApi('1'))
db = client["QisssaSuna"]

stories_collection = db['stories']
user_stories = db['userstories']
story_voices = db['storyvoices']
story_images = db['storyimages']
user_stories = db['userstories']


@app.get("/")
async def index():
    return {"message": "hello"}

def split_into_chunks(content, max_words_per_chunk):
    words = content.split()
    content_chunks = [' '.join(words[i:i+max_words_per_chunk]) for i in range(0, len(words), max_words_per_chunk)]
    return content_chunks

@app.post("/generate_AIB_predefined")
async def generate_aib_predefined( voicename: str = Form(...), user_id: str = Form(...), story: str = Form(...), story_id: str = Form(...),storyname: str = Form(...)):
    try:
        print("Story content:", story)
        content_chunks = split_into_chunks(story, max_words_per_chunk=18)

        voices = []
        print("CONTENT CHUNKS:", content_chunks)
        for idx, chunk in enumerate(content_chunks):
            output_voices_folder = f'qissaSunao/output/{user_id}/{story_id}/{storyname.strip()}/{voicename}'
            voice = tts(chunk, voicename, output_voices_folder)
            voices.append({"voice":voice})
        voices_data = {
            "user": user_id,
            "story": story_id,
            "voices": voices
        }
        story_voices.insert_one(voices_data)
        images_urls = []
        images = story_illustrations(story)
        for image_url in images:
            images_urls.append({"image":image_url})
        images_data = {
            "user": user_id,
            "story": story_id,
            "images": images_urls
        }
        story_images.insert_one(images_data)      
    except Exception as e:
        traceback_str = traceback.format_exc()
        print("Error:", traceback_str)
        return JSONResponse(content={'error': str(e)}, status_code=500)

@app.post("/generate_AIB_custom")
async def generate_aib_custom( username: str = Form(...), voicename: str = Form(...), user_id: str = Form(...), story_id: str = Form(...), file: UploadFile = File(None), story: str = Form(...), storyname: str = Form(...)):
    try:        
        if story.lower() == 'pdf' and file!='N.A':
            base_pdf_filename = f"{username}_{user_id}_custom_story"
            existing_files = os.listdir(".\\uploaded_data\\users_custom_stories")
            existing_suffixes = [
                int(re.search(f"{base_pdf_filename}_(\d+)\\.pdf", filename).group(1))
                for filename in existing_files
                if re.match(f"{base_pdf_filename}_\\d+\\.pdf", filename)
            ]
            if existing_suffixes:
                pdf_suffix = max(existing_suffixes) + 1
            else:
                pdf_suffix = 1

            pdf_filename = f"{base_pdf_filename}_{pdf_suffix}.pdf"
            pdf_to_upload = f".\\uploaded_data\\users_custom_stories\\{pdf_filename}"

            with open(pdf_to_upload, "wb") as pdf_file:
                pdf_file.write(file.file.read())
            try:
                pdf_document = Document(document_path=pdf_to_upload, language='urd')
                pdf2text = PDF2Text(document=pdf_document)
                content_list = pdf2text.extract()
                
                if content_list and isinstance(content_list, list) and len(content_list) > 0:
                    content_dict = content_list[0]
                    if 'text' in content_dict:
                        content = content_dict['text']                     
                        print(content)
                    else:
                        return JSONResponse(content={'error': "No 'text' key found in the dictionary"}, status_code=500)
                else:
                    return JSONResponse(content={'error': "Invalid content format from PDF extraction"}, status_code=500)
            except Exception as e:
                traceback_str = traceback.format_exc()
                print("Error:", traceback_str)
                return JSONResponse(content={'error': str(e)}, status_code=500)
        else:
            content = story
            pdf_to_upload = 'not_file'
        content_chunks = split_into_chunks(content, max_words_per_chunk=18)
        voices = []
        print("CONTENT CHUNKS:", content_chunks)
        for idx, chunk in enumerate(content_chunks):
            output_voices_folder = f'qissaSunao/output/{user_id}/{story_id}/{storyname.strip()}/{voicename}'
            voice = tts(chunk, voicename, output_voices_folder)
            voices.append({"voice":voice})
        voices_data = {
            "user": user_id,
            "story": story_id,
            "voices": voices
        }
        result_voices = story_voices.insert_one(voices_data)
        voices_id = result_voices.inserted_id
        images_urls = []
        images = story_illustrations(story)
        print(images)
        for image_url in images:
            images_urls.append({"image":image_url})
        images_data = {
            "user": user_id,
            "story": story_id,
            "images": images_urls
        }
        result_images = story_images.insert_one(images_data)
        images_id = result_images.inserted_id
        user_id = ObjectId(user_id)
        user_story_data = {
            "user": user_id,
            "storyname": storyname,
            "storycontent": content,
            "description": content,
            "uservoice": "Echo",
            "storycover": images_id,
            "storyimages": images_id,
            "storyvoices": voices_id,
        }
        user_stories.insert_one(user_story_data)
        
    except Exception as e:
        traceback_str = traceback.format_exc()
        print("Error:", traceback_str)
        return JSONResponse(content={'error': str(e)}, status_code=500)


def tts(text, voice, path):
    if voice=="youtuber":
        voice_to_clone = f".\\tortoise\\voices\\amjad"
        # voice_samples, _ = load_voice(voice_to_clone)
        text=[text]
        # audio = tts.tts_with_preset(text, voice_samples=voice_samples, preset='high_quality')
        filename = "output.wav"
        # torchaudio.save(filename, audio.squeeze(0), 24000)

        result = cloudinary.uploader.upload(audio_file, folder=path,resource_type="video")
        os.remove(audio_file)
        return result["secure_url"]
    else:
        url = "https://open-ai-text-to-speech1.p.rapidapi.com/"

        payload = {
            "model": "tts-1",
            "input": f"{text}",
            "voice": f"{voice}"
        }
        headers = {
            "content-type": "application/json",
            "X-RapidAPI-Key": "72cb87f303msha8fbcd339398342p1af74ejsn57f84259fa26",
            "X-RapidAPI-Host": "open-ai-text-to-speech1.p.rapidapi.com"
        }

        response = requests.post(url, json=payload, headers=headers)
        content_type = response.headers.get("Content-Type")
        print(content_type)
        if response.status_code == 200:
            audio_data = BytesIO(response.content)
            audio_segment = AudioSegment.from_file(audio_data)

            # Save audio locally (optional)
            audio_file = "output_audio.mp3"
            audio_segment.export(audio_file, format="mp3")

            # Upload to Cloudinary
            result = cloudinary.uploader.upload(audio_file, folder=path,resource_type="video")
            os.remove(audio_file)
            return result["secure_url"]

            # Delete the local audio file
            
        else:
            print("Failed to generate audio. Status code:", response.status_code)

@app.post("/trans")
def translate_text(text: str):  
   prompt_urdu = """Translate the following Urdu story into English while ensuring consistency in the gender of characters throughout the narrative. Pay attention to maintaining the gender of each character as indicated in the original story."""
   
   completion = bot_client.chat.completions.create(
        model="gpt-3.5-turbo-1106",
        messages=[
            {"role": "system", "content": prompt_urdu},
            {"role": "user", "content": text},
        ],
    )
   translated_text = completion.choices[0].message.content.strip()
#    print(translated_text)
   return translated_text

def split_into_chunks_eng(story, chunk_size=18):
    words = story.split()
    num_chunks = (len(words) + int(chunk_size) - 1) // int(chunk_size)
    chunks = []

    for i in range(num_chunks):
        start_idx = i * int(chunk_size)
        end_idx = (i + 1) * int(chunk_size)
        chunk = ' '.join(words[start_idx:end_idx])
        chunks.append(chunk)
    return chunks

# @app.post("/story_chunkd")
# def prompt_generation(text: str):
    # character = characters_generation(text)
    # prompts = []
    # chunks = split_into_chunks_eng(text)

    # for chunk in chunks:
    #     # prompt_scenes = f"""Story scene:\n{chunk}\Create brief prompt for generating illustrations for this scene. Be specific about what the illustrations subject, the medium to be used, the preferred artistic style, elements of composition, color scheme, and lighting atmosphere.  ensure gender and age of characters from: \n{character}\n\n"""
        
    #     prompt_scenes = f"""Story scene:\n{chunk}\generate a prompt for children book image generation for scene: the prompt should have following things in it: subject,medium ,style  ,composition, color and lighting\n\n"""
    #     completion = bot_client.chat.completions.create(
    #         model="gpt-3.5-turbo-1106",
    #         messages=[
    #             {"role": "system", "content": prompt_scenes},
    #             {"role": "user", "content": chunk},
    #         ],
    #     )
    #     generated_scenes = completion.choices[0].message.content.strip()
    #     prompts.append(generated_scenes)
    #     print("chunk:", chunk)
    #     print("\nprompt:", generated_scenes)

    # return prompts

# @app.post("/story_character")
def characters_generation(text: str):
    prompts = []
    story = text
    prompt_characters = f"""Story:\n{story}\nExtract main characters from it, give a character description about them, including their age.\n\n"""
    completion = bot_client.chat.completions.create(
            model="gpt-3.5-turbo-1106",
            messages=[
                {"role": "system", "content": prompt_characters},
                {"role": "user", "content": story},
            ],
        )
    generated_characters = completion.choices[0].message.content.strip()
    prompts.append(generated_characters)
    print(generated_characters)
        
    return prompts

# @app.post("/story_prompt")
def prompt_generation(text: str):
    translated_story = translate_text(text)
    characters = characters_generation(translated_story)
    story_chunks = split_into_chunks_eng(translated_story)
    # story =str(story)
    generated_prompts = []
    for chunk in story_chunks:
        prompt_scenes = f"""Story Part:\n{chunk}\ngenerate a prompt for children  book img gen for this chunk of story: the prompt should have following things in it: subject,medium ,style  ,composition, color and lighting, the characters age should be consistent throughout story where characters are {characters}\nNOTE: prompt should be of 1000 characters"""
        # print(prompt_scenes)
        completion = bot_client.chat.completions.create(
            model="gpt-3.5-turbo-1106",
            messages=[
                {"role": "system", "content": prompt_scenes},
                {"role": "user", "content": chunk},
            ],
            max_tokens=150
        )
        generated_prompt = completion.choices[0].message.content.strip()
        generated_prompts.append(generated_prompt)
    return generated_prompts



# @app.post("/separate_scenes/")
# async def separate_scenes(input_text: str):
#     scenes = input_text.strip().split('\n\nScene ')
#     scene_dict = {}
#     for scene in scenes:
#         if not scene:
#             continue  # Skip empty strings
#         scene_num, scene_details = scene.split(':', 1)
#         scene_dict[f"Scene {scene_num.strip()}"] = scene_details.strip()
#         print(f"Scene {scene_num.strip()}:")
#         print(scene_details.strip())
#         print()
#     return scene_dict


# @app.post("/story_illustrations")
def story_illustrations(story_content:str = Form(...)):
    print(f"story_content: {story_content}")
    # translated_story = translate_text(story_content)
    # chunks = split_into_chunks_eng(translated_story, 36)
    prompt_gen = prompt_generation(story_content)
    # print(prompt_gen)
    # prompts = separate_scenes(prompt_gen)
    # print(prompts)
    images_urls = []
    for prompt_leonardo in prompt_gen:
        prompt = f"""Generate an image depicting the following scene:\nStory Scene:\n{prompt_leonardo}\n"""
        url = "https://cloud.leonardo.ai/api/rest/v1/generations"
        headers = {
            "accept": "application/json",
            "authorization": f"Bearer {leonardo_api}",
            "content-type": "application/json"
        }
        data = {
            "height": 512,
            "modelId": "6bef9f1b-29cb-40c7-b9df-32b51c1f67d3",
            "prompt": prompt,
            "width": 512
        }

        response =  requests.post(url, headers=headers, json=data)
        get_generation_id = response.json()
        print("ID", get_generation_id)

        print("testing response 12345", response)

        
        generation_id = get_generation_id['sdGenerationJob']['generationId']
        print("GENERATION ID: ", generation_id)
        time.sleep(4)
        while True:
            url = f"https://cloud.leonardo.ai/api/rest/v1/generations/{generation_id}"
            headers = {
                "accept": "application/json",
                "authorization": "Bearer 97c0603d-6847-44ca-872c-2938ef572fda"
            }

            response =requests.get(url, headers=headers)
            response_json = response.json()
            print("GOT",response_json)
            generated_images = response_json["generations_by_pk"]["generated_images"]
            if len(generated_images)>0:
                image_url = generated_images[-1]["url"]
                print("PICTURE",image_url)
                images_urls.append(image_url)
                break
            else:
                print("Waiting for images to be generated...")
                time.sleep(4)
    # # return {"message": "Data submitted successfully.", "translated_story": translated_story,"prompt":prompt_gen, "picture":image_url}
    # return {"message": "Data submitted successfully.","picture":image_url}
    print(images_urls)
    return images_urls

